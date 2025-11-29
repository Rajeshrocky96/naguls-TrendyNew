import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input, Button, Form, Select } from "antd";
import { UserOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";
import { useShop } from "@/context/ShopContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const UserDetails = () => {
  const navigate = useNavigate();
  const { user, updateProfile, isAuthenticated } = useShop();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    } else if (user) {
      form.setFieldsValue(user);
    }
  }, [isAuthenticated, user, navigate, form]);

  const onFinish = (values: any) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      updateProfile(values);
      setLoading(false);
      navigate("/");
    }, 1000);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="flex-1 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="bg-card rounded-2xl shadow-lg p-8 border border-border">
            <div className="text-center mb-8">
              <h1 className="font-display text-3xl font-bold text-primary mb-2">
                Edit Profile
              </h1>
              <p className="text-muted-foreground">
                Update your personal information
              </p>
            </div>

            <Form form={form} onFinish={onFinish} layout="vertical" size="large">
              <div className="grid grid-cols-2 gap-4">
                <Form.Item
                  name="firstName"
                  label="First Name"
                  rules={[{ required: true, message: "Required" }]}
                >
                  <Input prefix={<UserOutlined className="text-primary" />} className="h-12 rounded-xl" />
                </Form.Item>
                <Form.Item
                  name="lastName"
                  label="Last Name"
                  rules={[{ required: true, message: "Required" }]}
                >
                  <Input prefix={<UserOutlined className="text-primary" />} className="h-12 rounded-xl" />
                </Form.Item>
              </div>

              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: "Required" },
                  { type: "email", message: "Invalid email" },
                ]}
              >
                <Input
                  prefix={<MailOutlined className="text-primary" />}
                  className="h-12 rounded-xl"
                />
              </Form.Item>

              <Form.Item
                name="mobile"
                label="Mobile"
                rules={[
                  { required: true, message: "Required" },
                  { pattern: /^[0-9]{10}$/, message: "Invalid mobile number" },
                ]}
              >
                <Input
                  prefix={<PhoneOutlined className="text-primary" />}
                  maxLength={10}
                  className="h-12 rounded-xl"
                />
              </Form.Item>

              <Form.Item
                name="category"
                label="Shopping Category"
                rules={[{ required: true, message: "Required" }]}
              >
                <Select
                  className="h-12 rounded-xl"
                  options={[
                    { value: "men", label: "Men" },
                    { value: "women", label: "Women" },
                    { value: "kids", label: "Kids" },
                  ]}
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="w-full h-12 rounded-xl bg-primary hover:bg-primary-dark font-semibold text-lg"
              >
                Save Changes
              </Button>
            </Form>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default UserDetails;
