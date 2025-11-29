import { Button, Form, Input } from "antd";
import { MailOutlined, PhoneOutlined, EnvironmentOutlined } from "@ant-design/icons";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { toast } from "sonner";

const Contact = () => {
    const onFinish = (values: any) => {
        console.log("Received values of form: ", values);
        toast.success("Message sent successfully! We will get back to you soon.");
    };

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Header />
            <div className="flex-1 container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-primary mb-4">Contact Us</h1>
                        <p className="text-muted-foreground text-lg">
                            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="bg-card p-6 rounded-2xl shadow-sm border border-border">
                                <h3 className="text-xl font-semibold mb-6">Get in Touch</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <PhoneOutlined className="text-primary text-xl" />
                                        </div>
                                        <div>
                                            <p className="font-medium">Phone</p>
                                            <p className="text-muted-foreground">+91 98765 43210</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <MailOutlined className="text-primary text-xl" />
                                        </div>
                                        <div>
                                            <p className="font-medium">Email</p>
                                            <p className="text-muted-foreground">support@nagulstrendy.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <EnvironmentOutlined className="text-primary text-xl" />
                                        </div>
                                        <div>
                                            <p className="font-medium">Address</p>
                                            <p className="text-muted-foreground">
                                                123 Fashion Street, Trendy Nagar,<br />
                                                Bangalore, Karnataka - 560001
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-card p-8 rounded-2xl shadow-lg border border-border">
                            <h3 className="text-xl font-semibold mb-6">Send Message</h3>
                            <Form onFinish={onFinish} layout="vertical" size="large">
                                <Form.Item
                                    name="name"
                                    rules={[{ required: true, message: "Please enter your name" }]}
                                >
                                    <Input placeholder="Your Name" className="rounded-xl" />
                                </Form.Item>
                                <Form.Item
                                    name="email"
                                    rules={[
                                        { required: true, message: "Please enter your email" },
                                        { type: "email", message: "Invalid email" },
                                    ]}
                                >
                                    <Input placeholder="Your Email" className="rounded-xl" />
                                </Form.Item>
                                <Form.Item
                                    name="message"
                                    rules={[{ required: true, message: "Please enter your message" }]}
                                >
                                    <Input.TextArea
                                        placeholder="Your Message"
                                        rows={4}
                                        className="rounded-xl"
                                    />
                                </Form.Item>
                                <Button
                                    type="primary"
                                    htmlType="submit"
                                    className="w-full h-12 rounded-xl bg-primary hover:bg-primary-dark font-semibold"
                                >
                                    Send Message
                                </Button>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Contact;
