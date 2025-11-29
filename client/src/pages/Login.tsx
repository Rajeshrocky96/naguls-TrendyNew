import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input, Button, Form, Divider, Select } from "antd";
import { UserOutlined, LockOutlined, MailOutlined, PhoneOutlined, GoogleOutlined, FacebookOutlined, SafetyCertificateOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useShop } from "@/context/ShopContext";

const Login = () => {
  const navigate = useNavigate();
  const { login, register } = useShop();
  const [loading, setLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otpTimer, setOtpTimer] = useState(0);
  const [form] = Form.useForm();

  const [isOtpVerified, setIsOtpVerified] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpTimer]);

  const handleSendOtp = () => {
    const mobile = form.getFieldValue("mobile");
    if (!mobile || !/^[0-9]{10}$/.test(mobile)) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);
    // Simulate OTP API call
    setTimeout(() => {
      setLoading(false);
      setShowOtp(true);
      setOtpTimer(30);
      toast.success("OTP sent successfully to " + mobile);
    }, 1000);
  };

  const handleResendOtp = () => {
    handleSendOtp();
  };

  const handleVerifyOtp = () => {
    const otp = form.getFieldValue("otp");
    if (!otp || otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    // Simulate OTP verification
    if (otp === "123456") { // Mock OTP
      setIsOtpVerified(true);
      setShowOtp(false);
      toast.success("Mobile number verified successfully!");
    } else {
      toast.error("Invalid OTP. Try 123456");
    }
  };

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      if (isSignup) {
        if (values.password !== values.confirmPassword) {
          toast.error("Passwords do not match");
          setLoading(false);
          return;
        }

        if (!isOtpVerified) {
          toast.error("Please verify your mobile number first");
          setLoading(false);
          return;
        }

        const success = register({
          username: values.username,
          password: values.password,
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          mobile: values.mobile,
          category: values.category,
        });
        if (success) {
          navigate("/");
        }
      } else {
        const success = login(values.username, values.password);
        if (success) {
          navigate("/");
        }
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    toast.success(`Signing in with ${provider}...`);
    // Implement social login logic here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-primary/10 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-card rounded-2xl shadow-lg p-8 border border-border">
          <div className="text-center mb-8">
            <h1 className="font-display text-4xl font-bold text-primary mb-2">
              Naguls Trendy Collections
            </h1>
            <p className="text-muted-foreground">
              {isSignup ? "Create your account" : "Welcome back! Login to continue"}
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <Button
              size="large"
              className="w-full h-12 rounded-xl flex items-center justify-center gap-2"
              onClick={() => handleSocialLogin("Google")}
            >
              <GoogleOutlined className="text-xl" />
              Continue with Google
            </Button>
            <Button
              size="large"
              className="w-full h-12 rounded-xl flex items-center justify-center gap-2"
              onClick={() => handleSocialLogin("Facebook")}
            >
              <FacebookOutlined className="text-xl" />
              Continue with Facebook
            </Button>
          </div>

          <Divider className="text-muted-foreground">or</Divider>

          <Form form={form} onFinish={onFinish} layout="vertical" size="large">
            {isSignup && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <Form.Item
                    name="firstName"
                    rules={[{ required: true, message: "Required" }]}
                  >
                    <Input placeholder="First Name" className="h-12 rounded-xl" />
                  </Form.Item>
                  <Form.Item
                    name="lastName"
                    rules={[{ required: true, message: "Required" }]}
                  >
                    <Input placeholder="Last Name" className="h-12 rounded-xl" />
                  </Form.Item>
                </div>

                <Form.Item
                  name="email"
                  rules={[
                    { required: true, message: "Please enter your email" },
                    { type: "email", message: "Invalid email" },
                  ]}
                >
                  <Input
                    prefix={<MailOutlined className="text-primary" />}
                    placeholder="Email Address"
                    className="h-12 rounded-xl"
                  />
                </Form.Item>

                <div className="flex gap-2 items-start">
                  <Form.Item
                    name="mobile"
                    className="flex-1"
                    rules={[
                      { required: true, message: "Please enter your mobile number" },
                      { pattern: /^[0-9]{10}$/, message: "Invalid mobile number" },
                    ]}
                  >
                    <Input
                      prefix={<PhoneOutlined className="text-primary" />}
                      placeholder="Mobile Number"
                      maxLength={10}
                      className="h-12 rounded-xl"
                    />
                  </Form.Item>
                  <Button
                    type={isOtpVerified ? "primary" : "default"}
                    className={`h-12 rounded-xl px-4 ${isOtpVerified ? "bg-green-500 hover:bg-green-600 border-green-500" : ""}`}
                    onClick={handleSendOtp}
                    disabled={otpTimer > 0 || isOtpVerified}
                  >
                    {isOtpVerified ? "Verified" : otpTimer > 0 ? `Wait ${otpTimer}s` : "Verify"}
                  </Button>
                </div>

                {showOtp && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mb-4"
                  >
                    <div className="flex gap-2 items-start">
                      <Form.Item
                        name="otp"
                        rules={[{ required: true, message: "Please enter OTP" }]}
                        className="mb-2 flex-1"
                      >
                        <Input
                          prefix={<SafetyCertificateOutlined className="text-primary" />}
                          placeholder="Enter OTP"
                          maxLength={6}
                          className="h-12 rounded-xl"
                        />
                      </Form.Item>
                      <Button
                        type="primary"
                        className="h-12 rounded-xl px-4"
                        onClick={handleVerifyOtp}
                      >
                        Submit
                      </Button>
                    </div>
                    <div className="text-right">
                      <Button
                        type="link"
                        size="small"
                        onClick={handleResendOtp}
                        disabled={otpTimer > 0}
                        className="text-primary p-0 h-auto"
                      >
                        Resend OTP
                      </Button>
                    </div>
                  </motion.div>
                )}

                <Form.Item
                  name="category"
                  rules={[{ required: true, message: "Please select a category" }]}
                >
                  <Select
                    placeholder="Select Category"
                    className="h-12 rounded-xl"
                    options={[
                      { value: "men", label: "Men" },
                      { value: "women", label: "Women" },
                      { value: "kids", label: "Kids" },
                    ]}
                  />
                </Form.Item>
              </>
            )}

            <Form.Item
              name="username"
              rules={[{ required: true, message: "Please enter your username" }]}
            >
              <Input
                prefix={<UserOutlined className="text-primary" />}
                placeholder="Username"
                className="h-12 rounded-xl"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: "Please enter your password" }]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-primary" />}
                placeholder="Password"
                className="h-12 rounded-xl"
              />
            </Form.Item>

            {isSignup && (
              <Form.Item
                name="confirmPassword"
                dependencies={['password']}
                rules={[
                  { required: true, message: "Please confirm your password" },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('The two passwords that you entered do not match!'));
                    },
                  }),
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined className="text-primary" />}
                  placeholder="Confirm Password"
                  className="h-12 rounded-xl"
                />
              </Form.Item>
            )}

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary-dark font-semibold text-lg"
            >
              {isSignup ? "Create Account" : "Login"}
            </Button>
          </Form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsSignup(!isSignup);
                form.resetFields();
                setShowOtp(false);
                setOtpTimer(0);
              }}
              className="text-primary hover:underline font-medium"
            >
              {isSignup
                ? "Already have an account? Login"
                : "Don't have an account? Sign Up"}
            </button>
          </div>

          <div className="mt-4 text-center text-sm text-muted-foreground">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
