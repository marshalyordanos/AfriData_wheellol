import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button, ConfigProvider, Form, Input, message, Modal } from "antd";
import { ArrowLeft } from "lucide-react";
import { normalizeEthiopianPhone } from "../../utils/phoneNumber_Formatter";
import authService from "../../api/auth.service";
import logoOnDark from "../../assets/LogoOrange.png";
import BrandMark from "../landing/BrandMark";
import { LOGIN_THEME } from "./authTheme";
import "./login.css";

const RegistrationPage = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [verifyModalVisible, setVerifyModalVisible] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [registeredPhone, setRegisteredPhone] = useState("");

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const normalizedPhone = normalizeEthiopianPhone(values.phone);

      const payload = {
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phone: normalizedPhone ? String(normalizedPhone) : String(values.phone),
        password: values.password,
        role: "HOST",
      };

      const res = await authService.register(payload);
      if (res?.status === 200 || res?.status === 201 || res?.data?.success) {
        message.success("Registration successful! Please verify your phone.");
        setRegisteredPhone(normalizedPhone ? String(normalizedPhone) : String(values.phone));
        setVerifyModalVisible(true);
      } else {
        message.info("Registration completed. Please check your email and sign in.");
        navigate("/login");
      }
    } catch (err) {
      console.error("Registration failed:", err);
      message.error(err?.response?.data?.message || err?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const onVerify = async (vals) => {
    setVerifyLoading(true);
    try {
      await authService.verifyPhoneNumber({ phone: registeredPhone, otp: vals.otp });
      message.success("Phone verified. You can now sign in.");
      setVerifyModalVisible(false);
      navigate("/login");
    } catch (err) {
      console.error("Phone verification failed", err);
      message.error(err?.response?.data?.message || err?.message || "Verification failed.");
    } finally {
      setVerifyLoading(false);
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
            <p className="lg-kicker">Wheellol suppliers</p>
            <h2 className="lg-panel-title">
              Put your car
              <br />
              to work.
            </h2>
            <dl className="lg-roles">
              <div>
                <dt>Pricing</dt>
                <dd>We agree the price with you for every rental.</dd>
              </div>
              <div>
                <dt>Your car</dt>
                <dd>Hide it in the app whenever you need it yourself.</dd>
              </div>
            </dl>
          </div>

          <p className="lg-panel-foot">
            Looking to rent a car? <Link to="/#get-app">Get the Wheellol app</Link>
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
            <h1 className="lg-title">Create a supplier account</h1>
            <p className="lg-sub">List your car on Wheellol. We'll text a code to confirm your phone.</p>

            <Form
              name="registerForm"
              layout="vertical"
              onFinish={onFinish}
              autoComplete="off"
              requiredMark={false}
              form={form}
              className="lg-form"
            >
              <Form.Item
                label="First name"
                name="firstName"
                rules={[{ required: true, whitespace: true, message: "Enter your first name." }]}
              >
                <Input size="large" autoComplete="given-name" />
              </Form.Item>

              <Form.Item
                label="Last name"
                name="lastName"
                rules={[{ required: true, whitespace: true, message: "Enter your last name." }]}
              >
                <Input size="large" autoComplete="family-name" />
              </Form.Item>

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Enter your email." },
                  { type: "email", message: "Enter a valid email address." },
                ]}
              >
                <Input size="large" autoComplete="email" />
              </Form.Item>

              <Form.Item
                label="Phone number"
                name="phone"
                rules={[
                  {
                    validator: (_, value) => {
                      if (!value) return Promise.reject("Enter your phone number.");
                      const normalized = normalizeEthiopianPhone(value);
                      if (/^\+251\d{9}$/.test(normalized)) return Promise.resolve();
                      const digits = String(value).replace(/[^\d]/g, "");
                      if (digits.length < 9) return Promise.reject("That phone number is too short.");
                      return Promise.reject("Enter a valid Ethiopian phone number.");
                    },
                  },
                ]}
              >
                <Input size="large" inputMode="tel" autoComplete="tel" placeholder="09… or +251 9…" />
              </Form.Item>

              <Form.Item
                label="Password"
                name="password"
                rules={[
                  { required: true, message: "Enter a password." },
                  { min: 6, message: "Use at least 6 characters." },
                ]}
              >
                <Input.Password size="large" autoComplete="new-password" />
              </Form.Item>

              <Button type="primary" htmlType="submit" loading={loading} block size="large" className="lg-submit">
                Create account
              </Button>
            </Form>

            <p className="lg-register">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </main>

        <Modal
          open={verifyModalVisible}
          onCancel={() => setVerifyModalVisible(false)}
          footer={null}
          destroyOnClose
          width={440}
          wrapClassName="lg-modal"
        >
          <div className="lg-modal-head">
            <span className="lg-step">Last step</span>
            <h3>Verify your phone</h3>
            <p>We sent a verification code to your phone. Enter it below.</p>
          </div>
          <Form layout="vertical" requiredMark={false} className="lg-form" onFinish={onVerify}>
            <Form.Item name="otp" label="Verification code" rules={[{ required: true, message: "Enter the code." }]}>
              <Input size="large" inputMode="numeric" autoComplete="one-time-code" />
            </Form.Item>
            <Button type="primary" htmlType="submit" loading={verifyLoading} block size="large">
              Verify
            </Button>
          </Form>
        </Modal>
      </div>
    </ConfigProvider>
  );
};

export default RegistrationPage;
