import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Computer, Cog, DollarSign, Palette, Microscope, BookOpen, Users, Globe } from 'lucide-react';
import AdmissionModal from '@/components/AdmissionModal';
import csImage from '@/assets/dept-cs.jpg';
import engineeringImage from '@/assets/dept-engineering.jpg';
import businessImage from '@/assets/dept-business.jpg';

const departments = [
  {
    id: 'cs',
    name: 'Computer Science',
    icon: Computer,
    image: csImage,
    description: 'Cutting-edge technology and software development programs.',
    colors: 'from-blue-500 to-cyan-400',
    programs: {
      undergraduate: [
        'Bachelor of Computer Science',
        'Bachelor of Software Engineering',
        'Bachelor of Information Technology',
        'Bachelor of Cybersecurity'
      ],
      postgraduate: [
        'Master of Computer Science',
        'Master of Artificial Intelligence',
        'Master of Data Science',
        'PhD in Computer Science'
      ]
    }
  },
  {
    id: 'engineering',
    name: 'Engineering',
    icon: Cog,
    image: engineeringImage,
    description: 'Advanced engineering disciplines with hands-on experience.',
    colors: 'from-orange-500 to-red-400',
    programs: {
      undergraduate: [
        'Bachelor of Mechanical Engineering',
        'Bachelor of Electrical Engineering',
        'Bachelor of Civil Engineering',
        'Bachelor of Chemical Engineering'
      ],
      postgraduate: [
        'Master of Engineering Management',
        'Master of Mechanical Engineering',
        'Master of Electrical Engineering',
        'PhD in Engineering'
      ]
    }
  },
  {
    id: 'business',
    name: 'Business Administration',
    icon: DollarSign,
    image: businessImage,
    description: 'Strategic business education for future leaders.',
    colors: 'from-yellow-500 to-orange-400',
    programs: {
      undergraduate: [
        'Bachelor of Business Administration',
        'Bachelor of Finance',
        'Bachelor of Marketing',
        'Bachelor of International Business'
      ],
      postgraduate: [
        'Master of Business Administration',
        'Master of Finance',
        'Master of Marketing',
        'PhD in Business Administration'
      ]
    }
  },
  {
    id: 'arts',
    name: 'Liberal Arts',
    icon: Palette,
    image: '/api/placeholder/400/300',
    description: 'Creative and cultural studies for well-rounded education.',
    colors: 'from-purple-500 to-pink-400',
    programs: {
      undergraduate: [
        'Bachelor of Fine Arts',
        'Bachelor of Literature',
        'Bachelor of Philosophy',
        'Bachelor of History'
      ],
      postgraduate: [
        'Master of Fine Arts',
        'Master of Literature',
        'Master of Philosophy',
        'PhD in Liberal Arts'
      ]
    }
  },
  {
    id: 'science',
    name: 'Natural Sciences',
    icon: Microscope,
    image: '/api/placeholder/400/300',
    description: 'Research-driven programs in physics, chemistry, and biology.',
    colors: 'from-green-500 to-teal-400',
    programs: {
      undergraduate: [
        'Bachelor of Physics',
        'Bachelor of Chemistry',
        'Bachelor of Biology',
        'Bachelor of Mathematics'
      ],
      postgraduate: [
        'Master of Science',
        'Master of Applied Mathematics',
        'Master of Biotechnology',
        'PhD in Natural Sciences'
      ]
    }
  },
  {
    id: 'social',
    name: 'Social Sciences',
    icon: Users,
    image: '/api/placeholder/400/300',
    description: 'Understanding society, behavior, and human relationships.',
    colors: 'from-indigo-500 to-purple-400',
    programs: {
      undergraduate: [
        'Bachelor of Psychology',
        'Bachelor of Sociology',
        'Bachelor of Political Science',
        'Bachelor of Anthropology'
      ],
      postgraduate: [
        'Master of Psychology',
        'Master of Social Work',
        'Master of Public Administration',
        'PhD in Social Sciences'
      ]
    }
  }
];

const Departments = () => {
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'undergraduate' | 'postgraduate'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedDepartmentName, setSelectedDepartmentName] = useState('');

  const handleCourseClick = (courseName: string, departmentName: string) => {
    setSelectedCourse(courseName);
    setSelectedDepartmentName(departmentName);
    setIsModalOpen(true);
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
              Departments & Courses
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Explore our comprehensive range of academic departments and discover the program that's right for you.
            </p>
            
            {/* Filter Buttons */}
            <div className="flex justify-center space-x-4">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
                className="glow-hover"
              >
                All Programs
              </Button>
              <Button
                variant={filter === 'undergraduate' ? 'default' : 'outline'}
                onClick={() => setFilter('undergraduate')}
                className="glow-hover"
              >
                Undergraduate
              </Button>
              <Button
                variant={filter === 'postgraduate' ? 'default' : 'outline'}
                onClick={() => setFilter('postgraduate')}
                className="glow-hover"
              >
                Postgraduate
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card 
                  className={`interactive-card glass border-0 overflow-hidden cursor-pointer transition-all duration-500 ${
                    selectedDept === dept.id ? 'scale-105 shadow-elegant' : ''
                  }`}
                  onClick={() => setSelectedDept(selectedDept === dept.id ? null : dept.id)}
                >
                  <CardContent className="p-0">
                    {/* Department Image */}
                    <div 
                      className="h-48 bg-cover bg-center relative overflow-hidden"
                      style={{ backgroundImage: `url(${dept.image})` }}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${dept.colors} opacity-80`}></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-white">
                          <dept.icon className="h-16 w-16 mx-auto mb-4 opacity-90" />
                          <h3 className="text-2xl font-bold">{dept.name}</h3>
                        </div>
                      </div>
                    </div>
                    
                    {/* Department Info */}
                    <div className="p-6">
                      <p className="text-muted-foreground mb-4">{dept.description}</p>
                      
                      {/* Expanded Content */}
                      {selectedDept === dept.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="space-y-6"
                        >
                          {/* Undergraduate Programs */}
                          {(filter === 'all' || filter === 'undergraduate') && (
                            <div>
                              <h4 className="font-semibold text-primary mb-3 flex items-center">
                                <BookOpen className="h-4 w-4 mr-2" />
                                Undergraduate Programs
                              </h4>
                               <div className="space-y-2">
                                 {dept.programs.undergraduate.map((program) => (
                                   <Badge 
                                     key={program} 
                                     variant="secondary" 
                                     className="mr-2 mb-2 cursor-pointer hover:scale-105 hover:shadow-glow transition-all duration-300"
                                     onClick={(e) => {
                                       e.stopPropagation();
                                       handleCourseClick(program, dept.name);
                                     }}
                                   >
                                     {program}
                                   </Badge>
                                 ))}
                               </div>
                            </div>
                          )}
                          
                          {/* Postgraduate Programs */}
                          {(filter === 'all' || filter === 'postgraduate') && (
                            <div>
                              <h4 className="font-semibold text-accent mb-3 flex items-center">
                                <Globe className="h-4 w-4 mr-2" />
                                Postgraduate Programs
                              </h4>
                               <div className="space-y-2">
                                 {dept.programs.postgraduate.map((program) => (
                                   <Badge 
                                     key={program} 
                                     variant="outline" 
                                     className="mr-2 mb-2 border-accent text-accent cursor-pointer hover:scale-105 hover:shadow-glow hover:bg-accent/10 transition-all duration-300"
                                     onClick={(e) => {
                                       e.stopPropagation();
                                       handleCourseClick(program, dept.name);
                                     }}
                                   >
                                     {program}
                                   </Badge>
                                 ))}
                               </div>
                            </div>
                          )}
                          
                          <Button className="w-full glow-hover">
                            Learn More About {dept.name}
                          </Button>
                        </motion.div>
                      )}
                      
                      {selectedDept !== dept.id && (
                        <div className="text-center">
                          <Button variant="ghost" className="w-full">
                            Click to Explore Programs
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="academic-heading text-4xl font-bold mb-6">
              Ready to Start Your Academic Journey?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of students who have transformed their lives through our world-class education programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="glow-hover">
                Apply Now
              </Button>
              <Button variant="outline" size="lg" className="glow-hover">
                Request Information
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Admission Modal */}
      <AdmissionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedCourse={selectedCourse}
        departmentName={selectedDepartmentName}
      />
    </div>
  );
};

export default Departments;