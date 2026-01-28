import { motion } from "framer-motion";
import { portfolioConfig } from "@/config/portfolio";
import { Code2, Users, Briefcase } from "lucide-react";

const stats = [
  {
    icon: Briefcase,
    value: portfolioConfig.about.yearsOfExperience,
    label: "Years Experience",
  },
  {
    icon: Code2,
    value: portfolioConfig.about.projectsCompleted,
    label: "Projects Completed",
  },
  {
    icon: Users,
    value: portfolioConfig.about.happyClients,
    label: "Happy Clients",
  },
];

export const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="code-font text-primary text-sm mb-2">// about me</p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Get To <span className="gradient-text">Know Me</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* About Text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="surface surface-hover p-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-destructive" />
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <div className="w-3 h-3 rounded-full bg-accent" />
                  </div>
                  <span className="code-font text-xs text-muted-foreground ml-2">about.tsx</span>
                </div>
                <div className="space-y-4 text-muted-foreground">
                  {portfolioConfig.about.description.split("\n").map((paragraph, index) => (
                    <p key={index} className="leading-relaxed">
                      {paragraph.trim()}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid gap-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="surface surface-hover p-6 flex items-center gap-4"
                >
                  <div className="p-3 rounded-lg bg-primary/10">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold gradient-text">{stat.value}+</div>
                    <div className="text-muted-foreground text-sm">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
