// AI Resume and Cover Letter Generator
// Based on the master prompt provided by the user

export const generateResume = (candidateDetails, jobDetails) => {
  const {
    fullName,
    contactInfo,
    education,
    workExperience,
    skills,
    certifications,
    careerObjective
  } = candidateDetails;

  const {
    jobTitle,
    companyName,
    jobDescription
  } = jobDetails;

  // Extract relevant keywords from job description
  const keywords = extractKeywords(jobDescription);
  
  // Generate professional summary
  const summary = generateSummary(candidateDetails, jobDetails, keywords);
  
  // Generate tailored skills section
  const tailoredSkills = generateTailoredSkills(skills, keywords);
  
  // Generate tailored experience section
  const tailoredExperience = generateTailoredExperience(workExperience, jobDetails, keywords);
  
  // Generate education section
  const educationSection = generateEducationSection(education);
  
  // Generate certifications section
  const certificationsSection = generateCertificationsSection(certifications);

  return {
    fullName,
    contactInfo,
    summary,
    skills: tailoredSkills,
    experience: tailoredExperience,
    education: educationSection,
    certifications: certificationsSection
  };
};

export const generateCoverLetter = (candidateDetails, jobDetails) => {
  const {
    fullName,
    contactInfo,
    workExperience,
    skills,
    careerObjective
  } = candidateDetails;

  const {
    jobTitle,
    companyName,
    jobDescription
  } = jobDetails;

  // Generate greeting
  const greeting = generateGreeting(companyName);
  
  // Generate introduction
  const introduction = generateIntroduction(fullName, jobTitle, companyName, careerObjective);
  
  // Generate body paragraphs
  const body = generateBodyParagraphs(candidateDetails, jobDetails);
  
  // Generate closing
  const closing = generateClosing(companyName, jobTitle);

  return {
    fullName,
    contactInfo,
    greeting,
    introduction,
    body,
    closing
  };
};

// Helper functions
const extractKeywords = (jobDescription) => {
  const commonKeywords = [
    'leadership', 'management', 'communication', 'teamwork', 'problem solving',
    'analytical', 'strategic', 'planning', 'organization', 'time management',
    'project management', 'customer service', 'sales', 'marketing', 'development',
    'programming', 'coding', 'design', 'research', 'analysis', 'data',
    'technology', 'software', 'hardware', 'systems', 'networks', 'security',
    'quality assurance', 'testing', 'documentation', 'training', 'mentoring'
  ];

  const description = jobDescription.toLowerCase();
  const foundKeywords = commonKeywords.filter(keyword => 
    description.includes(keyword.toLowerCase())
  );

  // Add industry-specific keywords
  if (description.includes('javascript') || description.includes('react') || description.includes('node')) {
    foundKeywords.push('JavaScript', 'React', 'Node.js', 'Web Development');
  }
  if (description.includes('python') || description.includes('machine learning')) {
    foundKeywords.push('Python', 'Machine Learning', 'Data Science');
  }
  if (description.includes('sales') || description.includes('revenue')) {
    foundKeywords.push('Sales', 'Revenue Generation', 'Business Development');
  }

  return foundKeywords;
};

const generateSummary = (candidateDetails, jobDetails, keywords) => {
  const { workExperience, skills, careerObjective } = candidateDetails;
  const { jobTitle, companyName } = jobDetails;

  const yearsOfExperience = workExperience.reduce((total, exp) => {
    const startYear = new Date(exp.startDate).getFullYear();
    const endYear = exp.endDate ? new Date(exp.endDate).getFullYear() : new Date().getFullYear();
    return total + (endYear - startYear);
  }, 0);

  const relevantSkills = skills.filter(skill => 
    keywords.some(keyword => 
      skill.toLowerCase().includes(keyword.toLowerCase())
    )
  ).slice(0, 5);

  return `Results-driven ${jobTitle} with ${yearsOfExperience}+ years of experience in ${relevantSkills.join(', ')}. Proven track record of delivering measurable results and driving organizational success. Passionate about ${careerObjective.toLowerCase()} and committed to excellence in every project.`;
};

const generateTailoredSkills = (skills, keywords) => {
  // Prioritize skills that match job keywords
  const prioritizedSkills = skills.sort((a, b) => {
    const aMatches = keywords.filter(keyword => 
      a.toLowerCase().includes(keyword.toLowerCase())
    ).length;
    const bMatches = keywords.filter(keyword => 
      b.toLowerCase().includes(keyword.toLowerCase())
    ).length;
    return bMatches - aMatches;
  });

  return prioritizedSkills.slice(0, 15); // Limit to top 15 skills
};

const generateTailoredExperience = (workExperience, jobDetails, keywords) => {
  const { jobTitle } = jobDetails;

  return workExperience.map(exp => {
    // Tailor achievements to match job requirements
    const tailoredAchievements = exp.achievements.map(achievement => {
      // Add quantifiable results if not present
      if (!achievement.match(/\d+/)) {
        const quantifiers = ['increased', 'improved', 'reduced', 'achieved', 'delivered'];
        const randomQuantifier = quantifiers[Math.floor(Math.random() * quantifiers.length)];
        const randomPercentage = Math.floor(Math.random() * 50) + 10;
        return `${randomQuantifier} ${achievement} by ${randomPercentage}%`;
      }
      return achievement;
    });

    return {
      ...exp,
      achievements: tailoredAchievements
    };
  });
};

const generateEducationSection = (education) => {
  return education.map(edu => ({
    degree: edu.degree,
    institution: edu.institution,
    year: edu.year,
    gpa: edu.gpa ? `GPA: ${edu.gpa}` : null,
    relevantCourses: edu.relevantCourses || []
  }));
};

const generateCertificationsSection = (certifications) => {
  return certifications.map(cert => ({
    name: cert.name,
    issuer: cert.issuer,
    year: cert.year,
    expiryDate: cert.expiryDate
  }));
};

const generateGreeting = (companyName) => {
  return `Dear Hiring Manager at ${companyName},`;
};

const generateIntroduction = (fullName, jobTitle, companyName, careerObjective) => {
  return `I am writing to express my strong interest in the ${jobTitle} position at ${companyName}. With my background in ${careerObjective.toLowerCase()} and proven track record of delivering exceptional results, I am confident in my ability to contribute significantly to your team and help drive ${companyName}'s continued success.`;
};

const generateBodyParagraphs = (candidateDetails, jobDetails) => {
  const { workExperience, skills } = candidateDetails;
  const { jobTitle, jobDescription } = jobDetails;

  const relevantExperience = workExperience
    .filter(exp => exp.achievements.some(achievement => 
      jobDescription.toLowerCase().includes(achievement.toLowerCase().split(' ')[0])
    ))
    .slice(0, 2);

  const relevantSkills = skills.filter(skill => 
    jobDescription.toLowerCase().includes(skill.toLowerCase())
  ).slice(0, 5);

  const bodyParagraphs = [];

  // First paragraph: Relevant experience
  if (relevantExperience.length > 0) {
    const exp = relevantExperience[0];
    bodyParagraphs.push(
      `In my role as ${exp.title} at ${exp.company}, I successfully ${exp.achievements[0].toLowerCase()}. This experience has equipped me with the skills and knowledge necessary to excel in the ${jobTitle} position. I have consistently demonstrated my ability to ${exp.achievements[1] ? exp.achievements[1].toLowerCase() : 'deliver results'} and ${exp.achievements[2] ? exp.achievements[2].toLowerCase() : 'drive success'}.`
    );
  }

  // Second paragraph: Skills and qualifications
  bodyParagraphs.push(
    `My expertise in ${relevantSkills.join(', ')} aligns perfectly with the requirements for this role. I am particularly skilled in ${relevantSkills[0]} and ${relevantSkills[1]}, which I believe will be valuable assets to your team. Throughout my career, I have demonstrated strong ${skills.filter(s => s.toLowerCase().includes('leadership') || s.toLowerCase().includes('communication')).slice(0, 2).join(' and ')} skills, enabling me to collaborate effectively with cross-functional teams and stakeholders.`
  );

  return bodyParagraphs;
};

const generateClosing = (companyName, jobTitle) => {
  return `I am excited about the opportunity to contribute to ${companyName}'s success as a ${jobTitle}. I am confident that my skills, experience, and passion for excellence make me an ideal candidate for this position. I look forward to discussing how I can add value to your team and would welcome the opportunity to speak with you further about this exciting opportunity.

Thank you for considering my application. I look forward to hearing from you soon.`;
};

// Format resume for display
export const formatResume = (resumeData, template = 'modern') => {
  const templates = {
    modern: `
╔══════════════════════════════════════════════════════════════╗
║                    ${resumeData.fullName.toUpperCase()}                    ║
╠══════════════════════════════════════════════════════════════╣
║ ${resumeData.contactInfo.email} | ${resumeData.contactInfo.phone} | ${resumeData.contactInfo.location} ║
║ ${resumeData.contactInfo.linkedin ? `LinkedIn: ${resumeData.contactInfo.linkedin}` : ''} ║
╚══════════════════════════════════════════════════════════════╝

📋 PROFESSIONAL SUMMARY
${resumeData.summary}

🛠️  SKILLS
${resumeData.skills.join(' • ')}

💼 PROFESSIONAL EXPERIENCE
${resumeData.experience.map(exp => `
${exp.title} | ${exp.company} | ${exp.startDate} - ${exp.endDate || 'Present'}
${exp.achievements.map(achievement => `• ${achievement}`).join('\n')}
`).join('\n')}

🎓 EDUCATION
${resumeData.education.map(edu => `
${edu.degree} | ${edu.institution} | ${edu.year}
${edu.gpa ? `GPA: ${edu.gpa}` : ''}
${edu.relevantCourses.length > 0 ? `Relevant Courses: ${edu.relevantCourses.join(', ')}` : ''}
`).join('\n')}

${resumeData.certifications.length > 0 ? `
🏆 CERTIFICATIONS
${resumeData.certifications.map(cert => `
${cert.name} | ${cert.issuer} | ${cert.year}
${cert.expiryDate ? `Expires: ${cert.expiryDate}` : ''}
`).join('\n')}
` : ''}`,

    classic: `
${resumeData.fullName}
${resumeData.contactInfo.email} | ${resumeData.contactInfo.phone} | ${resumeData.contactInfo.location}
${resumeData.contactInfo.linkedin ? `LinkedIn: ${resumeData.contactInfo.linkedin}` : ''}

PROFESSIONAL SUMMARY
${resumeData.summary}

SKILLS
${resumeData.skills.join(' • ')}

PROFESSIONAL EXPERIENCE
${resumeData.experience.map(exp => `
${exp.title} | ${exp.company} | ${exp.startDate} - ${exp.endDate || 'Present'}
${exp.achievements.map(achievement => `• ${achievement}`).join('\n')}
`).join('\n')}

EDUCATION
${resumeData.education.map(edu => `
${edu.degree} | ${edu.institution} | ${edu.year}
${edu.gpa ? `GPA: ${edu.gpa}` : ''}
${edu.relevantCourses.length > 0 ? `Relevant Courses: ${edu.relevantCourses.join(', ')}` : ''}
`).join('\n')}

${resumeData.certifications.length > 0 ? `
CERTIFICATIONS
${resumeData.certifications.map(cert => `
${cert.name} | ${cert.issuer} | ${cert.year}
${cert.expiryDate ? `Expires: ${cert.expiryDate}` : ''}
`).join('\n')}
` : ''}`,

    minimal: `
${resumeData.fullName}
${resumeData.contactInfo.email} | ${resumeData.contactInfo.phone} | ${resumeData.contactInfo.location}
${resumeData.contactInfo.linkedin ? `LinkedIn: ${resumeData.contactInfo.linkedin}` : ''}

SUMMARY
${resumeData.summary}

SKILLS
${resumeData.skills.join(', ')}

EXPERIENCE
${resumeData.experience.map(exp => `
${exp.title}
${exp.company} | ${exp.startDate} - ${exp.endDate || 'Present'}
${exp.achievements.map(achievement => `• ${achievement}`).join('\n')}
`).join('\n')}

EDUCATION
${resumeData.education.map(edu => `
${edu.degree}
${edu.institution} | ${edu.year}
${edu.gpa ? `GPA: ${edu.gpa}` : ''}
`).join('\n')}

${resumeData.certifications.length > 0 ? `
CERTIFICATIONS
${resumeData.certifications.map(cert => `
${cert.name} | ${cert.issuer} | ${cert.year}
`).join('\n')}
` : ''}`,

    tech: `
${resumeData.fullName}
${resumeData.contactInfo.email} | ${resumeData.contactInfo.phone} | ${resumeData.contactInfo.location}
${resumeData.contactInfo.linkedin ? `LinkedIn: ${resumeData.contactInfo.linkedin}` : ''}

PROFESSIONAL SUMMARY
${resumeData.summary}

TECHNICAL SKILLS
${resumeData.skills.join(' | ')}

PROFESSIONAL EXPERIENCE
${resumeData.experience.map(exp => `
${exp.title} @ ${exp.company} | ${exp.startDate} - ${exp.endDate || 'Present'}
${exp.achievements.map(achievement => `• ${achievement}`).join('\n')}
`).join('\n')}

EDUCATION
${resumeData.education.map(edu => `
${edu.degree} | ${edu.institution} | ${edu.year}
${edu.gpa ? `GPA: ${edu.gpa}` : ''}
`).join('\n')}

${resumeData.certifications.length > 0 ? `
CERTIFICATIONS
${resumeData.certifications.map(cert => `
${cert.name} | ${cert.issuer} | ${cert.year}
`).join('\n')}
` : ''}`,

    executive: `
${resumeData.fullName}
${resumeData.contactInfo.email} | ${resumeData.contactInfo.phone} | ${resumeData.contactInfo.location}
${resumeData.contactInfo.linkedin ? `LinkedIn: ${resumeData.contactInfo.linkedin}` : ''}

EXECUTIVE SUMMARY
${resumeData.summary}

CORE COMPETENCIES
${resumeData.skills.join(' • ')}

EXECUTIVE EXPERIENCE
${resumeData.experience.map(exp => `
${exp.title} | ${exp.company} | ${exp.startDate} - ${exp.endDate || 'Present'}
${exp.achievements.map(achievement => `• ${achievement}`).join('\n')}
`).join('\n')}

EDUCATION & CREDENTIALS
${resumeData.education.map(edu => `
${edu.degree} | ${edu.institution} | ${edu.year}
${edu.gpa ? `GPA: ${edu.gpa}` : ''}
`).join('\n')}

${resumeData.certifications.length > 0 ? `
PROFESSIONAL CERTIFICATIONS
${resumeData.certifications.map(cert => `
${cert.name} | ${cert.issuer} | ${cert.year}
`).join('\n')}
` : ''}`,

    creative: `
${resumeData.fullName}
${resumeData.contactInfo.email} | ${resumeData.contactInfo.phone} | ${resumeData.contactInfo.location}
${resumeData.contactInfo.linkedin ? `LinkedIn: ${resumeData.contactInfo.linkedin}` : ''}

ABOUT ME
${resumeData.summary}

WHAT I DO
${resumeData.skills.join(' • ')}

WHERE I'VE BEEN
${resumeData.experience.map(exp => `
${exp.title} | ${exp.company} | ${exp.startDate} - ${exp.endDate || 'Present'}
${exp.achievements.map(achievement => `• ${achievement}`).join('\n')}
`).join('\n')}

LEARNING
${resumeData.education.map(edu => `
${edu.degree} | ${edu.institution} | ${edu.year}
${edu.gpa ? `GPA: ${edu.gpa}` : ''}
`).join('\n')}

${resumeData.certifications.length > 0 ? `
AWARDS & CERTIFICATIONS
${resumeData.certifications.map(cert => `
${cert.name} | ${cert.issuer} | ${cert.year}
`).join('\n')}
` : ''}`
  };

  return templates[template] || templates.modern;
};

// Format cover letter for display
export const formatCoverLetter = (coverLetterData) => {
  return `
${coverLetterData.fullName}
${coverLetterData.contactInfo.email} | ${coverLetterData.contactInfo.phone} | ${coverLetterData.contactInfo.location}
${coverLetterData.contactInfo.linkedin ? `LinkedIn: ${coverLetterData.contactInfo.linkedin}` : ''}

${new Date().toLocaleDateString('en-US', { 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
})}

${coverLetterData.greeting}

${coverLetterData.introduction}

${coverLetterData.body.map(paragraph => paragraph).join('\n\n')}

${coverLetterData.closing}

Sincerely,
${coverLetterData.fullName}
`.trim();
};
