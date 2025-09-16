import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  inquiry: string;
  message: string;
};

const contactInfo = [
  {
    icon: MapPin,
    title: 'Campus Address',
    details: '123 Excellence Avenue\nAcademic District, ED 12345',
    color: 'primary',
  },
  {
    icon: Phone,
    title: 'Phone Numbers',
    details: 'Admissions: +1 (555) 123-4567\nGeneral: +1 (555) 123-4568',
    color: 'accent',
  },
  {
    icon: Mail,
    title: 'Email Addresses',
    details: 'admissions@excellence.edu\ninfo@excellence.edu',
    color: 'secondary',
  },
  {
    icon: Clock,
    title: 'Office Hours',
    details: 'Mon-Fri: 8:00 AM - 6:00 PM\nSat: 9:00 AM - 2:00 PM',
    color: 'primary',
  },
];

const ContactUs = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log('Form submitted:', data);
    
    toast({
      title: "Message Sent Successfully!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
    
    reset();
    setIsSubmitting(false);
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="academic-heading text-5xl md:text-6xl font-bold mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get in touch with our admissions team and start your journey toward academic excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="interactive-card glass border-0 p-6 h-full text-center">
                  <CardContent className="p-0">
                    <div className={`bg-gradient-${info.color} p-4 rounded-lg w-fit mx-auto mb-4`}>
                      <info.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-semibold mb-3">{info.title}</h3>
                    <p className="text-muted-foreground whitespace-pre-line text-sm">
                      {info.details}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="glass border-0 p-8">
                <CardContent className="p-0">
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-primary p-3 rounded-lg mr-4">
                      <MessageCircle className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h2 className="academic-heading text-3xl font-bold">Send us a Message</h2>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          {...register('name', { required: 'Name is required' })}
                          className="glass border-white/20 focus:border-primary focus:ring-primary"
                          placeholder="Your full name"
                        />
                        {errors.name && (
                          <p className="text-destructive text-sm">{errors.name.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          {...register('email', { 
                            required: 'Email is required',
                            pattern: {
                              value: /^\S+@\S+$/i,
                              message: 'Invalid email address'
                            }
                          })}
                          className="glass border-white/20 focus:border-primary focus:ring-primary"
                          placeholder="your.email@example.com"
                        />
                        {errors.email && (
                          <p className="text-destructive text-sm">{errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          {...register('phone')}
                          className="glass border-white/20 focus:border-primary focus:ring-primary"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="inquiry">Inquiry Type *</Label>
                        <Select onValueChange={(value) => setValue('inquiry', value)}>
                          <SelectTrigger className="glass border-white/20 focus:border-primary focus:ring-primary">
                            <SelectValue placeholder="Select inquiry type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="admissions">Admissions</SelectItem>
                            <SelectItem value="programs">Academic Programs</SelectItem>
                            <SelectItem value="financial-aid">Financial Aid</SelectItem>
                            <SelectItem value="campus-visit">Campus Visit</SelectItem>
                            <SelectItem value="general">General Information</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        {...register('subject', { required: 'Subject is required' })}
                        className="glass border-white/20 focus:border-primary focus:ring-primary"
                        placeholder="Brief subject of your inquiry"
                      />
                      {errors.subject && (
                        <p className="text-destructive text-sm">{errors.subject.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        {...register('message', { required: 'Message is required' })}
                        className="glass border-white/20 focus:border-primary focus:ring-primary min-h-[120px]"
                        placeholder="Please provide details about your inquiry..."
                      />
                      {errors.message && (
                        <p className="text-destructive text-sm">{errors.message.message}</p>
                      )}
                    </div>

                    <Button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full glow-hover"
                      size="lg"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Map and Location */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Interactive Map Placeholder */}
              <Card className="glass border-0 overflow-hidden">
                <CardContent className="p-0">
                  <div className="h-80 bg-gradient-to-br from-primary/20 to-accent/20 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <MapPin className="h-16 w-16 text-primary mx-auto mb-4 animate-bounce" />
                        <h3 className="text-xl font-semibold mb-2">Campus Location</h3>
                        <p className="text-muted-foreground">
                          Excellence University<br />
                          123 Excellence Avenue<br />
                          Academic District, ED 12345
                        </p>
                      </div>
                    </div>
                    {/* Animated location pins */}
                    <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-primary rounded-full pulse-glow"></div>
                    <div className="absolute top-3/4 right-1/3 w-2 h-2 bg-accent rounded-full pulse-glow"></div>
                    <div className="absolute bottom-1/4 left-1/2 w-2 h-2 bg-secondary rounded-full pulse-glow"></div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact Cards */}
              <div className="space-y-4">
                <Card className="glass border-0 p-6">
                  <CardContent className="p-0">
                    <h3 className="font-semibold mb-4 text-primary">Admissions Office</h3>
                    <div className="space-y-2 text-sm">
                      <p className="flex items-center">
                        <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                        +1 (555) 123-ADMIT
                      </p>
                      <p className="flex items-center">
                        <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                        admissions@excellence.edu
                      </p>
                      <p className="flex items-center">
                        <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                        Mon-Fri: 8AM-6PM
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass border-0 p-6">
                  <CardContent className="p-0">
                    <h3 className="font-semibold mb-4 text-accent">Student Services</h3>
                    <div className="space-y-2 text-sm">
                      <p className="flex items-center">
                        <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                        +1 (555) 123-HELP
                      </p>
                      <p className="flex items-center">
                        <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                        support@excellence.edu
                      </p>
                      <p className="flex items-center">
                        <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                        24/7 Online Support
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="academic-heading text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground">
              Quick answers to common inquiries
            </p>
          </motion.div>

          <div className="space-y-6">
            {[
              {
                q: "When is the application deadline?",
                a: "Application deadlines vary by program. Fall semester applications are typically due by March 1st, while Spring semester applications are due by October 1st."
              },
              {
                q: "Do you offer campus tours?",
                a: "Yes! We offer both guided campus tours and virtual tours. You can schedule a visit through our admissions office or take a virtual tour on our website."
              },
              {
                q: "What financial aid options are available?",
                a: "We offer various financial aid options including scholarships, grants, work-study programs, and student loans. Our financial aid office can help you explore all available options."
              },
              {
                q: "How can I check my application status?",
                a: "You can check your application status through our online student portal. You'll receive login credentials via email after submitting your application."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="glass border-0 p-6">
                  <CardContent className="p-0">
                    <h3 className="font-semibold text-primary mb-3">{faq.q}</h3>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;