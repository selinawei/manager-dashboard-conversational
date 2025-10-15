import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Mock team data
const teamData = {
  members: [
    { 
      id: 1, 
      name: 'Alice Chen', 
      role: 'Senior Engineer', 
      skills: ['Python', 'Django', 'PostgreSQL'],
      performance: 4.5,
      expertise: 'Backend Development',
      availability: 'Available',
      currentProjects: ['API Redesign', 'Database Migration']
    },
    { 
      id: 2, 
      name: 'Bob Smith', 
      role: 'Frontend Developer', 
      skills: ['React', 'TypeScript', 'CSS'],
      performance: 4.2,
      expertise: 'UI/UX Design',
      availability: 'Busy until Friday',
      currentProjects: ['Dashboard Redesign']
    },
    { 
      id: 3, 
      name: 'Carol Martinez', 
      role: 'Data Scientist', 
      skills: ['TensorFlow', 'Python', 'Statistics'],
      performance: 4.7,
      expertise: 'ML/AI',
      availability: 'Available',
      currentProjects: ['Predictive Model', 'Data Pipeline']
    },
    { 
      id: 4, 
      name: 'David Kim', 
      role: 'DevOps Engineer', 
      skills: ['Docker', 'Kubernetes', 'AWS'],
      performance: 4.0,
      expertise: 'Infrastructure',
      availability: 'On vacation until Monday',
      currentProjects: ['CI/CD Pipeline']
    },
    { 
      id: 5, 
      name: 'Emma Johnson', 
      role: 'Product Designer', 
      skills: ['Figma', 'User Testing', 'Prototyping'],
      performance: 4.3,
      expertise: 'User Research',
      availability: 'Available',
      currentProjects: ['Mobile App Design']
    },
    { 
      id: 6, 
      name: 'Frank Lee', 
      role: 'Junior Developer', 
      skills: ['JavaScript', 'Node.js', 'React'],
      performance: 3.5,
      expertise: 'Full Stack',
      availability: 'Available for mentoring',
      currentProjects: ['Learning Project']
    }
  ],
  recentActivities: [
    'Alice completed the API security audit',
    'Bob pushed new UI components to staging',
    'Carol improved model accuracy by 12%',
    'Emma conducted user interviews with 5 customers'
  ]
};

// AI chat endpoint - simple pattern matching
app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  const lowerMessage = message.toLowerCase();
  
  let response = '';
  
  // Pattern matching for different queries
  if (lowerMessage.includes('who') && (lowerMessage.includes('best') || lowerMessage.includes('good'))) {
    if (lowerMessage.includes('backend') || lowerMessage.includes('api')) {
      response = "👩‍💻 **Alice Chen** is your best choice for backend work. She's a Senior Engineer with 4.5/5 performance, expert in Python, Django, and PostgreSQL. Currently available and working on API Redesign and Database Migration.";
    } else if (lowerMessage.includes('frontend') || lowerMessage.includes('ui') || lowerMessage.includes('design')) {
      response = "🎨 For frontend work, **Bob Smith** (Frontend Developer, 4.2/5) or **Emma Johnson** (Product Designer, 4.3/5) are excellent choices. Bob specializes in React/TypeScript, while Emma excels at user research and prototyping. Note: Bob is busy until Friday.";
    } else if (lowerMessage.includes('ml') || lowerMessage.includes('ai') || lowerMessage.includes('data')) {
      response = "🤖 **Carol Martinez** is your ML/AI expert with the highest performance score (4.7/5). She recently improved model accuracy by 12% and is currently available. Skills: TensorFlow, Python, Statistics.";
    } else if (lowerMessage.includes('devops') || lowerMessage.includes('infrastructure')) {
      response = "☁️ **David Kim** handles DevOps and infrastructure. He's experienced with Docker, Kubernetes, and AWS (4.0/5 performance). Currently on vacation until Monday, working on CI/CD Pipeline.";
    } else {
      response = "🌟 Top performers on the team:\n1. **Carol Martinez** (4.7/5) - ML/AI\n2. **Alice Chen** (4.5/5) - Backend\n3. **Emma Johnson** (4.3/5) - UX Design\n4. **Bob Smith** (4.2/5) - Frontend\n\nAll except David (on vacation) are currently available.";
    }
  } else if (lowerMessage.includes('available') || lowerMessage.includes('free')) {
    const available = teamData.members.filter(m => m.availability.toLowerCase().includes('available'));
    response = `✅ **Currently Available Team Members:**\n\n${available.map(m => 
      `• **${m.name}** (${m.role}) - ${m.expertise}\n  Skills: ${m.skills.join(', ')}`
    ).join('\n\n')}`;
  } else if (lowerMessage.includes('team') && lowerMessage.includes('size')) {
    response = `👥 Your team has **${teamData.members.length} members** across various roles:\n- 1 Senior Engineer\n- 1 Frontend Developer\n- 1 Data Scientist\n- 1 DevOps Engineer\n- 1 Product Designer\n- 1 Junior Developer`;
  } else if (lowerMessage.includes('performance') || lowerMessage.includes('score')) {
    const avgPerf = (teamData.members.reduce((sum, m) => sum + m.performance, 0) / teamData.members.length).toFixed(2);
    response = `📊 **Team Performance Overview:**\n\nAverage Performance: **${avgPerf}/5.0**\n\n${teamData.members.map(m => 
      `• ${m.name}: ${m.performance}/5 ${m.performance >= 4.5 ? '🌟' : m.performance >= 4.0 ? '✨' : '📈'}`
    ).join('\n')}`;
  } else if (lowerMessage.includes('skill') || lowerMessage.includes('expertise')) {
    const allSkills = [...new Set(teamData.members.flatMap(m => m.skills))];
    response = `🛠️ **Team Skills Coverage:**\n\n${allSkills.map(skill => {
      const experts = teamData.members.filter(m => m.skills.includes(skill));
      return `• **${skill}**: ${experts.map(e => e.name).join(', ')}`;
    }).join('\n')}`;
  } else if (lowerMessage.includes('recent') || lowerMessage.includes('activity') || lowerMessage.includes('update')) {
    response = `📢 **Recent Team Activities:**\n\n${teamData.recentActivities.map((a, i) => `${i + 1}. ${a}`).join('\n')}`;
  } else if (lowerMessage.includes('project')) {
    const projects = [...new Set(teamData.members.flatMap(m => m.currentProjects))];
    response = `📋 **Active Projects:**\n\n${projects.map(proj => {
      const assigned = teamData.members.filter(m => m.currentProjects.includes(proj));
      return `• **${proj}**\n  Team: ${assigned.map(a => a.name).join(', ')}`;
    }).join('\n\n')}`;
  } else if (lowerMessage.includes('help')) {
    response = `💡 **What I can help you with:**\n\n• "Who is best for [backend/frontend/ML/etc] work?"\n• "Who is available now?"\n• "What's the team performance?"\n• "What skills does the team have?"\n• "What are recent activities?"\n• "What projects are active?"\n• "How big is the team?"\n\nJust ask naturally!`;
  } else {
    response = `🤔 I'm not sure how to answer that. Try asking:\n\n• "Who is best for this task?"\n• "Who's available?"\n• "Show me team performance"\n• "What skills do we have?"\n\nType "help" for more options!`;
  }
  
  res.json({ response });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = 5002;
app.listen(PORT, () => {
  console.log(`🚀 Conversational AI Dashboard running on http://localhost:${PORT}`);
});
