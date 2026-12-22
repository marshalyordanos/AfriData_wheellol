import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { login, selectCurrentUser } from "../../redux/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";
import { Button, ConfigProvider, Form, Input, message, Modal } from "antd";
import { ArrowLeft, Lock, Phone } from "lucide-react";
import { normalizeEthiopianPhone } from "../../utils/phoneNumber_Formatter";
import logoOnDark from "../../assets/LogoOrange.png";
import BrandMark from "../landing/BrandMark";
import { LOGIN_THEME } from "./authTheme";
import "./login.css";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectCurrentUser);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [modalLoading, setModalLoading] = useState(false);
  const [forgotStep, setForgotStep] = useState(1); // 1: enter phone, 2: enter otp+newPassword
  const [forgotPhone, setForgotPhone] = useState("");

  useEffect(() => {
    if (user) {
      navigate("/dash");
    }
  }, [user, navigate]);

  const onFinish = async (values) => {
    setLoading(true);
    const payload = {
      ...values,
      phone: values.phone_number ? String(values.phone_number) : "",
    };
    delete payload.phone_number;
    // normalize phone silently before sending
    if (payload.phone) {
      const normalized = normalizeEthiopianPhone(payload.phone);
      if (normalized) payload.phone = String(normalized);
    }
    try {
      const actionResult = await dispatch(login(payload));
      if (login.fulfilled.match(actionResult)) {
        message.success("Login Successful!");
      } else {
        const errorMessage =
          actionResult.payload?.message ||
          "Login failed. Please check your credentials.";
        message.error(errorMessage);
      }
    } catch (err) {
      console.error("Failed to login:", err);
      message.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const showModal = () => setIsModalVisible(true);
  const handleCancel = () => {
    setIsModalVisible(false);
    setForgotStep(1);
    form.resetFields();
  };

  const handleForgotPassword = async (values) => {
    setModalLoading(true);
    try {
      // Step 1: request password reset via phone
      if (forgotStep === 1) {
        const phone = values.phone;
        if (!phone) {
          message.error("Please enter your phone number.");
          setModalLoading(false);
          return;
        }

        // Call backend to request password reset (sends otp to phone)
        // normalize phone silently
        const normalized = normalizeEthiopianPhone(phone) || phone;
        const AuthService = (await import("../../api/auth.service.js")).default;
        await AuthService.requestPasswordReset({ phoneNumber: normalized });

        setForgotPhone(phone);
        setForgotStep(2);
        message.success("Verification code sent to your phone.");
      } else {
        // Step 2: submit otp and new password
        const phone = values.phone || forgotPhone;
        const newPassword = values.newPassword;
        const otp = values.otp;

        if (!phone || !newPassword || !otp) {
          message.error("Please provide phone, OTP and new password.");
          setModalLoading(false);
          return;
        }

        // normalize phone silently
        const normalizedPhone = normalizeEthiopianPhone(phone) || phone;
        const AuthService = (await import("../../api/auth.service.js")).default;
        await AuthService.resetPassword({
          phoneNumber: normalizedPhone,
          newPassword,
          otp,
        });

        message.success("Password reset successful. You may now login.");
        handleCancel();
      }
    } catch (err) {
      console.error("Forgot password error:", err);
      const msg =
        err?.response?.data?.message || err?.message || "Request failed.";
      message.error(msg);
    } finally {
      setModalLoading(false);
    }
  };

  return (
    <ConfigProvider theme={LOGIN_THEME}>
    <div className="lg-page">
      {/* Left: brand panel */}
      <aside className="lg-panel">
        <BrandMark className="lg-panel-mark" />

        <Link to="/" className="lg-panel-logo" aria-label="Wheellol home">
          <img src={logoOnDark} alt="" />
        </Link>

        <div className="lg-panel-body">
          <p className="lg-kicker">Wheellol admin</p>
          <h2 className="lg-panel-title">
            For the Wheellol
            <br />
            team only.
          </h2>
          <dl className="lg-roles">
            <div>
              <dt>Staff</dt>
              <dd>Bookings, listing approvals and disputes.</dd>
            </div>
          </dl>
        </div>

        <p className="lg-panel-foot">
          Renting or listing a car? <Link to="/#get-app">Use the Wheellol app</Link>
        </p>
      </aside>

      {/* Right: form */}
      <main className="lg-main">
        <div className="lg-top">
          <Link to="/" className="lg-back">
            <ArrowLeft size={16} aria-hidden /> Back to Wheellol
          </Link>
        </div>

        <div className="lg-form-wrap">
          <img src="/logo.png" alt="Wheellol" className="lg-mark" />
          <h1 className="lg-title">Sign in</h1>
          <p className="lg-sub">Use the phone number and password on your Wheellol staff account.</p>

          <Form
            name="basic"
            layout="vertical"
            onFinish={onFinish}
            autoComplete="off"
            requiredMark={false}
            className="lg-form"
          >
            <Form.Item
              label="Phone number"
              name="phone_number"
              rules={[{ required: true, message: "Enter your phone number." }]}
            >
              <Input
                size="large"
                inputMode="tel"
                autoComplete="tel"
                placeholder="09… or +251 9…"
                prefix={<Phone size={16} className="lg-input-icon" aria-hidden />}
              />
            </Form.Item>

            <Form.Item
              label={
                <span className="lg-pass-label">
                  Password
                  <button type="button" className="lg-forgot" onClick={showModal}>
                    Forgot password?
                  </button>
                </span>
              }
              name="password"
              rules={[{ required: true, message: "Enter your password." }]}
            >
              <Input.Password
                size="large"
                autoComplete="current-password"
                prefix={<Lock size={16} className="lg-input-icon" aria-hidden />}
              />
            </Form.Item>

            <Button type="primary" htmlType="submit" loading={loading} block size="large" className="lg-submit">
              Sign in
            </Button>
          </Form>

        </div>
      </main>

      <Modal
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        destroyOnClose
        width={440}
        wrapClassName="lg-modal"
      >
        <div className="lg-modal-head">
          <span className="lg-step">Step {forgotStep} of 2</span>
          <h3>{forgotStep === 1 ? "Reset your password" : "Choose a new password"}</h3>
          <p>
            {forgotStep === 1
              ? "Enter your phone number and we'll text you a verification code."
              : "Enter the code we sent to your phone, then pick a new password."}
          </p>
        </div>

        {forgotStep === 1 ? (
          <Form form={form} onFinish={handleForgotPassword} layout="vertical" requiredMark={false} className="lg-form">
            <Form.Item
              name="phone"
              label="Phone number"
              rules={[{ required: true, message: "Enter your phone number." }]}
            >
              <Input size="large" inputMode="tel" placeholder="e.g. 0911123456" />
            </Form.Item>
            <Button type="primary" htmlType="submit" loading={modalLoading} block size="large">
              Send code
            </Button>
          </Form>
        ) : (
          <Form
            form={form}
            onFinish={handleForgotPassword}
            layout="vertical"
            requiredMark={false}
            className="lg-form"
            initialValues={{ phone: forgotPhone }}
          >
            <Form.Item name="phone" label="Phone number" rules={[{ required: true }]}>
              <Input size="large" inputMode="tel" />
            </Form.Item>

            <Form.Item name="otp" label="Verification code" rules={[{ required: true }]}>
              <Input size="large" inputMode="numeric" autoComplete="one-time-code" />
            </Form.Item>

            <Form.Item
              name="newPassword"
              label="New password"
              rules={[{ required: true, min: 6, message: "Use at least 6 characters." }]}
            >
              <Input.Password size="large" autoComplete="new-password" />
            </Form.Item>

            <Button type="primary" htmlType="submit" loading={modalLoading} block size="large">
              Reset password
            </Button>
            <button type="button" className="lg-modal-back" onClick={() => setForgotStep(1)}>
              <ArrowLeft size={14} aria-hidden /> Use a different number
            </button>
          </Form>
        )}
      </Modal>
    </div>
    </ConfigProvider>
  );
};

export default LoginPage;
