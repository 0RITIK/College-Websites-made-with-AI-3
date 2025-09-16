import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

// Parse CSV data for student performance visualization
const parseStudentData = async () => {
  try {
    const response = await fetch('/src/data/student_data.csv');
    const text = await response.text();
    const lines = text.trim().split('\n');
    const data = lines.slice(1).map(line => {
      const [cgpa, iq] = line.split(',');
      return {
        cgpa: parseFloat(cgpa),
        iq: parseInt(iq),
      };
    });
    return data;
  } catch (error) {
    // Fallback data if CSV can't be loaded
    return [
      { cgpa: 8.5, iq: 115 },
      { cgpa: 7.2, iq: 105 },
      { cgpa: 9.1, iq: 125 },
      { cgpa: 6.8, iq: 98 },
      { cgpa: 8.9, iq: 120 },
    ];
  }
};

const timelineEvents = [
  {
    year: '1970',
    title: 'Foundation',
    description: 'Excellence University was established with a vision to provide world-class education.',
  },
  {
    year: '1985',
    title: 'Research Expansion',
    description: 'Launched advanced research programs and state-of-the-art laboratories.',
  },
  {
    year: '2000',
    title: 'Digital Transformation',
    description: 'Integrated cutting-edge technology into all academic programs.',
  },
  {
    year: '2010',
    title: 'Global Recognition',
    description: 'Achieved international accreditation and established global partnerships.',
  },
  {
    year: '2020',
    title: 'Innovation Hub',
    description: 'Opened the Innovation and Entrepreneurship Center.',
  },
];

const achievements = [
  {
    icon: Award,
    title: 'Top 10 University',
    description: 'Ranked among the top 10 universities nationally',
    color: 'primary',
  },
  {
    icon: TrendingUp,
    title: '95% Graduate Success',
    description: 'Alumni achieve career success within 6 months',
    color: 'accent',
  },
  {
    icon: Target,
    title: '500+ Research Papers',
    description: 'Published annually in top-tier journals',
    color: 'secondary',
  },
];

const AboutUs = () => {
  const [studentData, setStudentData] = useState<any[]>([]);

  useEffect(() => {
    parseStudentData().then(setStudentData);
  }, []);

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
              About Excellence University
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              For over 50 years, we have been at the forefront of educational innovation, 
              shaping minds and transforming futures through academic excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="glass border-0 p-8 h-full">
                <CardContent className="p-0">
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-primary p-3 rounded-lg mr-4">
                      <Eye className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h2 className="academic-heading text-3xl font-bold">Our Vision</h2>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    To be a globally recognized institution that cultivates innovative thinkers, 
                    ethical leaders, and responsible citizens who contribute positively to society 
                    through knowledge, research, and service.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="glass border-0 p-8 h-full">
                <CardContent className="p-0">
                  <div className="flex items-center mb-6">
                    <div className="bg-gradient-accent p-3 rounded-lg mr-4">
                      <Target className="h-8 w-8 text-accent-foreground" />
                    </div>
                    <h2 className="academic-heading text-3xl font-bold">Our Mission</h2>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    To provide transformative educational experiences that foster critical thinking, 
                    creativity, and collaboration. We are committed to advancing knowledge through 
                    cutting-edge research and preparing students for meaningful careers.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Student Performance Analytics */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="academic-heading text-4xl font-bold mb-4">
              Academic Excellence Data
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our students consistently demonstrate outstanding academic performance and intellectual growth.
            </p>
          </motion.div>

          <Card className="glass border-0 p-8">
            <CardContent className="p-0">
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart data={studentData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                    <XAxis 
                      dataKey="cgpa" 
                      type="number" 
                      domain={[4, 10]}
                      tick={{ fill: 'hsl(var(--muted-foreground))' }}
                      label={{ value: 'CGPA', position: 'insideBottom', offset: -10, fill: 'hsl(var(--foreground))' }}
                    />
                    <YAxis 
                      dataKey="iq" 
                      type="number" 
                      domain={[80, 130]}
                      tick={{ fill: 'hsl(var(--muted-foreground))' }}
                      label={{ value: 'IQ Score', angle: -90, position: 'insideLeft', fill: 'hsl(var(--foreground))' }}
                    />
                    <Tooltip 
                      formatter={(value, name) => [value, name === 'cgpa' ? 'CGPA' : 'IQ Score']}
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                        color: 'hsl(var(--foreground))'
                      }}
                    />
                    <Scatter dataKey="iq" fill="hsl(var(--primary))" fillOpacity={0.8} />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              <p className="text-center text-muted-foreground mt-4">
                Correlation between student CGPA and IQ scores demonstrates our commitment to holistic development
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="academic-heading text-4xl font-bold mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-muted-foreground">
              Milestones in our quest for educational excellence
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-primary"></div>
            
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                  <Card className="glass border-0 p-6">
                    <CardContent className="p-0">
                      <div className="academic-heading text-2xl font-bold text-primary mb-2">
                        {event.year}
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{event.title}</h3>
                      <p className="text-muted-foreground">{event.description}</p>
                    </CardContent>
                  </Card>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-background pulse-glow"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="academic-heading text-4xl font-bold mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-muted-foreground">
              Recognition that reflects our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="interactive-card glass border-0 p-8 h-full text-center">
                  <CardContent className="p-0">
                    <div className={`bg-gradient-${achievement.color} p-4 rounded-lg w-fit mx-auto mb-6`}>
                      <achievement.icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4">{achievement.title}</h3>
                    <p className="text-muted-foreground">{achievement.description}</p>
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

export default AboutUs;