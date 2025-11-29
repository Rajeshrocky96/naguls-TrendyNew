import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Form } from "antd";
import { motion } from "framer-motion";
import { toast } from "sonner";
import OtpInput from "react-otp-input";

const OTPVerification = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const phoneNumber = localStorage.getItem("phoneNumber");

  const handleVerify = () => {
    if (otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    setLoading(true);
    // Simulate API call - in production, verify with backend
    setTimeout(() => {
      // For demo, accept "123456" as valid OTP
      if (otp === "123456") {
        localStorage.setItem("isAuthenticated", "true");
        toast.success("OTP verified successfully!");
        setLoading(false);
        navigate("/user-details");
      } else {
        toast.error("Invalid OTP. Try 123456 for demo");
        setLoading(false);
      }
    }, 1000);
  };

  const handleResendOTP = () => {
    toast.success("OTP resent successfully!");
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
            <h1 className="font-display text-3xl font-bold text-primary mb-2">
              Verify OTP
            </h1>
            <p className="text-muted-foreground">
              Enter the 6-digit code sent to
              <br />
              <span className="font-semibold text-foreground">{phoneNumber}</span>
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              (Use 123456 for demo)
            </p>
          </div>

          <Form onFinish={handleVerify} layout="vertical">
            <div className="flex justify-center mb-6">
              <OtpInput
                value={otp}
                onChange={setOtp}
                numInputs={6}
                renderInput={(props) => (
                  <input
                    {...props}
                    className="w-12 h-14 mx-1 text-center text-xl font-semibold border-2 border-border rounded-xl focus:border-primary focus:outline-none transition-colors"
                  />
                )}
              />
            </div>

            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="w-full h-12 rounded-xl bg-primary hover:bg-primary-dark font-semibold text-lg mb-4"
            >
              Verify OTP
            </Button>

            <Button
              type="link"
              onClick={handleResendOTP}
              className="w-full text-primary"
            >
              Resend OTP
            </Button>
          </Form>
        </div>
      </motion.div>
    </div>
  );
};

export default OTPVerification;
