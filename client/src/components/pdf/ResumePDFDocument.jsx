import { Document, Page, Text, View, Link, StyleSheet } from '@react-pdf/renderer';

// Map browser font selections to built-in @react-pdf standard fonts
const mapFontFamily = (font = '') => {
  if (font.toLowerCase().includes('georgia') || font.toLowerCase().includes('serif')) {
    return 'Times-Roman';
  }
  return 'Helvetica';
};

const createStyles = (template, accentColor, fontFamily) => {
  const isModern = template === 'modern';
  const isMinimal = template === 'minimal-ats';
  const isDeveloper = template === 'developer';
  const isExperienced = template === 'experienced';

  const baseFont = mapFontFamily(fontFamily);
  const boldFont = baseFont === 'Times-Roman' ? 'Times-Bold' : 'Helvetica-Bold';
  const italicFont = baseFont === 'Times-Roman' ? 'Times-Italic' : 'Helvetica-Oblique';

  return StyleSheet.create({
    page: {
      fontFamily: baseFont,
      fontSize: 9.5,
      color: '#18181B',
      backgroundColor: '#FFFFFF',
      paddingTop: isModern ? 0 : 32,
      paddingBottom: 32,
      paddingHorizontal: isModern ? 0 : 36,
      lineHeight: 1.4,
    },
    bodyContainer: {
      paddingHorizontal: isModern ? 36 : 0,
      paddingTop: isModern ? 18 : 0,
    },
    // Header variations per template
    headerWrapper: {
      marginBottom: 14,
      paddingBottom: isModern ? 18 : 8,
      paddingTop: isModern ? 24 : 0,
      paddingHorizontal: isModern ? 36 : 0,
      backgroundColor: isModern ? accentColor : 'transparent',
      borderBottomWidth: isModern ? 0 : isMinimal ? 1 : 2,
      borderBottomColor: isMinimal ? '#A1A1AA' : accentColor,
      borderLeftWidth: isDeveloper ? 4 : 0,
      borderLeftColor: accentColor,
      paddingLeft: isDeveloper ? 10 : isModern ? 36 : 0,
      textAlign: isMinimal ? 'center' : 'left',
      flexDirection: isExperienced ? 'row' : 'column',
      justifyContent: isExperienced ? 'space-between' : 'flex-start',
      alignItems: isExperienced ? 'flex-end' : isMinimal ? 'center' : 'flex-start',
    },
    name: {
      fontFamily: boldFont,
      fontSize: 20,
      color: isModern ? '#FFFFFF' : '#09090B',
      letterSpacing: isMinimal ? 1 : -0.2,
      textTransform: isMinimal ? 'uppercase' : 'none',
      marginBottom: 3,
    },
    contactLine: {
      fontSize: 8.5,
      color: isModern ? '#F4F4F5' : '#52525B',
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: isMinimal ? 'center' : isExperienced ? 'flex-end' : 'flex-start',
      textAlign: isExperienced ? 'right' : isMinimal ? 'center' : 'left',
    },
    // Section headings
    section: {
      marginBottom: 11,
    },
    sectionHeading: {
      fontFamily: boldFont,
      fontSize: 9.5,
      textTransform: 'uppercase',
      letterSpacing: 0.8,
      color: '#18181B',
      backgroundColor: isExperienced ? '#F4F4F5' : 'transparent',
      paddingVertical: isExperienced ? 2.5 : 0,
      paddingHorizontal: isExperienced ? 5 : 0,
      paddingBottom: isExperienced ? 2.5 : 2,
      borderBottomWidth: isExperienced ? 0 : 1,
      borderBottomColor: isMinimal ? '#18181B' : '#E4E4E7',
      marginBottom: 5,
    },
    // Entry layouts
    entryBlock: {
      marginBottom: 6,
    },
    rowBetween: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      gap: 8,
    },
    itemTitle: {
      fontFamily: boldFont,
      fontSize: 9.5,
      color: '#09090B',
    },
    itemSub: {
      fontSize: 8.5,
      color: '#52525B',
    },
    techText: {
      fontFamily: italicFont,
      fontSize: 8.5,
      color: '#52525B',
    },
    linkRow: {
      flexDirection: 'row',
      gap: 8,
    },
    link: {
      fontSize: 8,
      color: accentColor,
      textDecoration: 'underline',
    },
    paragraph: {
      fontSize: 9,
      color: '#27272A',
      lineHeight: 1.45,
    },
    bulletRow: {
      flexDirection: 'row',
      marginTop: 2,
      paddingLeft: 6,
    },
    bulletDot: {
      width: 10,
      fontSize: 9,
      color: '#27272A',
    },
    bulletText: {
      flex: 1,
      fontSize: 9,
      color: '#27272A',
      lineHeight: 1.38,
    },
    boldLabel: {
      fontFamily: boldFont,
    },
  });
};

const ensureUrl = (url = '') => (url.startsWith('http') ? url : `https://${url}`);

export default function ResumePDFDocument({ resume }) {
  if (!resume) return null;

  const {
    personalInfo = {},
    summary = '',
    education = [],
    skills = {},
    projects = [],
    experience = [],
    internships = [],
    certifications = [],
    achievements = [],
    sectionOrder = [],
    template = 'fresher',
    theme = {},
  } = resume;

  const accentColor = theme.primaryColor || '#4F46E5';
  const styles = createStyles(template, accentColor, theme.fontFamily);

  const contactItems = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.location,
    personalInfo.linkedin,
    personalInfo.github,
    personalInfo.portfolio,
  ].filter(Boolean);

  const renderSection = (key) => {
    switch (key) {
      case 'summary':
        return summary?.trim() ? (
          <View key={key} style={styles.section}>
            <Text style={styles.sectionHeading}>Professional Summary</Text>
            <Text style={styles.paragraph}>{summary}</Text>
          </View>
        ) : null;

      case 'education':
        return education.length > 0 ? (
          <View key={key} style={styles.section}>
            <Text style={styles.sectionHeading}>Education</Text>
            {education.map((edu) => (
              <View key={edu.id} style={styles.entryBlock} wrap={false}>
                <View style={styles.rowBetween}>
                  <Text style={styles.itemTitle}>{edu.college || 'College Name'}</Text>
                  <Text style={styles.itemSub}>
                    {edu.startYear}
                    {edu.endYear ? ` – ${edu.endYear}` : ''}
                  </Text>
                </View>
                <Text style={styles.itemSub}>
                  {[edu.degree, edu.branch].filter(Boolean).join(' in ')}
                  {edu.score ? ` • ${edu.scoreType}: ${edu.score}` : ''}
                </Text>
              </View>
            ))}
          </View>
        ) : null;

      case 'skills': {
        const hasSkills = Object.values(skills).some((arr) => arr?.length > 0);
        if (!hasSkills) return null;
        return (
          <View key={key} style={styles.section}>
            <Text style={styles.sectionHeading}>Technical Skills</Text>
            {skills.languages?.length > 0 && (
              <Text style={styles.paragraph}>
                <Text style={styles.boldLabel}>Languages: </Text>
                {skills.languages.join(', ')}
              </Text>
            )}
            {skills.frameworks?.length > 0 && (
              <Text style={styles.paragraph}>
                <Text style={styles.boldLabel}>Frameworks & Libraries: </Text>
                {skills.frameworks.join(', ')}
              </Text>
            )}
            {skills.databases?.length > 0 && (
              <Text style={styles.paragraph}>
                <Text style={styles.boldLabel}>Databases: </Text>
                {skills.databases.join(', ')}
              </Text>
            )}
            {skills.tools?.length > 0 && (
              <Text style={styles.paragraph}>
                <Text style={styles.boldLabel}>Developer Tools: </Text>
                {skills.tools.join(', ')}
              </Text>
            )}
          </View>
        );
      }

      case 'projects':
        return projects.length > 0 ? (
          <View key={key} style={styles.section}>
            <Text style={styles.sectionHeading}>Projects</Text>
            {projects.map((p) => (
              <View key={p.id} style={styles.entryBlock} wrap={false}>
                <View style={styles.rowBetween}>
                  <Text>
                    <Text style={styles.itemTitle}>{p.name || 'Project Title'}</Text>
                    {p.technologies?.length > 0 && (
                      <Text style={styles.techText}> | {p.technologies.join(', ')}</Text>
                    )}
                  </Text>
                  <View style={styles.linkRow}>
                    {p.githubLink && (
                      <Link src={ensureUrl(p.githubLink)} style={styles.link}>
                        GitHub
                      </Link>
                    )}
                    {p.liveLink && (
                      <Link src={ensureUrl(p.liveLink)} style={styles.link}>
                        Live Demo
                      </Link>
                    )}
                  </View>
                </View>
                {(p.bullets || []).filter(Boolean).map((b, i) => (
                  <View key={i} style={styles.bulletRow}>
                    <Text style={styles.bulletDot}>•</Text>
                    <Text style={styles.bulletText}>{b}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : null;

      case 'internships':
        return internships.length > 0 ? (
          <View key={key} style={styles.section}>
            <Text style={styles.sectionHeading}>Internships</Text>
            {internships.map((item) => (
              <View key={item.id} style={styles.entryBlock} wrap={false}>
                <View style={styles.rowBetween}>
                  <Text>
                    <Text style={styles.itemTitle}>{item.role || 'Intern Role'}</Text>
                    {item.company ? <Text style={styles.itemSub}> — {item.company}</Text> : null}
                  </Text>
                  <Text style={styles.itemSub}>
                    {item.startDate}
                    {item.endDate ? ` – ${item.endDate}` : ''}
                  </Text>
                </View>
                {(item.bullets || []).filter(Boolean).map((b, i) => (
                  <View key={i} style={styles.bulletRow}>
                    <Text style={styles.bulletDot}>•</Text>
                    <Text style={styles.bulletText}>{b}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : null;

      case 'experience':
        return experience.length > 0 ? (
          <View key={key} style={styles.section}>
            <Text style={styles.sectionHeading}>Work Experience</Text>
            {experience.map((item) => (
              <View key={item.id} style={styles.entryBlock} wrap={false}>
                <View style={styles.rowBetween}>
                  <Text>
                    <Text style={styles.itemTitle}>{item.role || 'Job Title'}</Text>
                    {item.company ? <Text style={styles.itemSub}> — {item.company}</Text> : null}
                  </Text>
                  <Text style={styles.itemSub}>
                    {item.startDate}
                    {item.endDate ? ` – ${item.endDate}` : ''}
                  </Text>
                </View>
                {(item.bullets || []).filter(Boolean).map((b, i) => (
                  <View key={i} style={styles.bulletRow}>
                    <Text style={styles.bulletDot}>•</Text>
                    <Text style={styles.bulletText}>{b}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : null;

      case 'certifications':
        return certifications.length > 0 ? (
          <View key={key} style={styles.section}>
            <Text style={styles.sectionHeading}>Certifications</Text>
            {certifications.map((c) => (
              <Text key={c.id} style={[styles.paragraph, { marginBottom: 2 }]}>
                <Text style={styles.boldLabel}>{c.name}</Text>
                {c.issuer ? ` — ${c.issuer}` : ''}
                {c.date ? ` (${c.date})` : ''}
              </Text>
            ))}
          </View>
        ) : null;

      case 'achievements': {
        const list = achievements.filter(Boolean);
        return list.length > 0 ? (
          <View key={key} style={styles.section}>
            <Text style={styles.sectionHeading}>Achievements</Text>
            {list.map((a, i) => (
              <View key={i} style={styles.bulletRow}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>{a}</Text>
              </View>
            ))}
          </View>
        ) : null;
      }

      default:
        return null;
    }
  };

  return (
    <Document title={resume.title || 'Resume'} author={personalInfo.fullName || 'ResumeAI'}>
      <Page size="A4" style={styles.page}>
        <View style={styles.headerWrapper}>
          <View>
            <Text style={styles.name}>{personalInfo.fullName || 'Your Name'}</Text>
            {template === 'experienced' && personalInfo.location ? (
              <Text style={styles.itemSub}>{personalInfo.location}</Text>
            ) : null}
          </View>

          {contactItems.length > 0 && (
            <Text style={styles.contactLine}>
              {contactItems.join(template === 'minimal-ats' ? ' | ' : '  •  ')}
            </Text>
          )}
        </View>

        <View style={styles.bodyContainer}>
          {sectionOrder.map((key) => renderSection(key))}
        </View>
      </Page>
    </Document>
  );
}