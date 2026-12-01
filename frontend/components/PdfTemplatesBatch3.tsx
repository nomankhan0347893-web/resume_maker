// @ts-nocheck
import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';
import { ResumeData, CoverLetterData, ColorPalette } from '@/lib/types';

// ==========================================
// 1. SlantedTeal
// ==========================================
export const SlantedTealResume: React.FC<{ data: ResumeData; color: ColorPalette }> = ({ data, color }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', backgroundColor: '#FFFFFF' },
    leftCol: { width: '35%', backgroundColor: color.primary || '#006666', padding: 20, color: '#FFFFFF' },
    rightCol: { width: '65%', padding: 20 },
    name: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
    sectionTitleLeft: { fontSize: 14, fontWeight: 'bold', marginTop: 15, marginBottom: 5, borderBottom: '1 solid #FFF', paddingBottom: 2 },
    sectionTitleRight: { fontSize: 14, fontWeight: 'bold', marginTop: 15, marginBottom: 5, color: color.primary || '#006666', borderBottom: `1 solid ${color.primary || '#006666'}`, paddingBottom: 2 },
    text: { fontSize: 10, marginBottom: 4, lineHeight: 1.4 },
    photo: { width: 100, height: 100, borderRadius: 50, alignSelf: 'center', marginBottom: 20 }
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.leftCol}>
          {data.photoBase64 && <Image src={data.photoBase64} style={styles.photo} />}
          <Text style={styles.sectionTitleLeft}>CONTACT</Text>
          <Text style={styles.text}>{data.contact || ""}</Text>
          <Text style={styles.text}>{""}</Text>
          <Text style={styles.text}>{""}</Text>
          
          <Text style={styles.sectionTitleLeft}>EDUCATION</Text>
          {data.education.map((ed, i) => (
            <View key={i} style={{ marginBottom: 10 }}>
              <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{ed.degree}</Text>
              <Text style={styles.text}>{ed.school} | {ed.startDate} - {ed.endDate}</Text>
            </View>
          ))}
          
          <Text style={styles.sectionTitleLeft}>SKILLS</Text>
          <Text style={styles.text}>{data.skills.join(', ')}</Text>
          
          {data.languages && data.languages.length > 0 && (
            <>
              <Text style={styles.sectionTitleLeft}>LANGUAGES</Text>
              <Text style={styles.text}>{data.languages.join(', ')}</Text>
            </>
          )}
          
          {data.hobbies && data.hobbies.length > 0 && (
            <>
              <Text style={styles.sectionTitleLeft}>HOBBIES</Text>
              <Text style={styles.text}>{data.hobbies.join(', ')}</Text>
            </>
          )}
        </View>
        <View style={styles.rightCol}>
          <Text style={{...styles.name, color: color.primary || '#006666'}}>{data.name || ""}</Text>
          <Text style={{fontSize: 14, color: '#555', marginBottom: 20}}>{data.jobTitle || ""}</Text>
          
          <Text style={styles.sectionTitleRight}>PROFILE</Text>
          <Text style={styles.text}>{data.summary}</Text>
          
          <Text style={styles.sectionTitleRight}>WORK EXPERIENCE</Text>
          {data.experience.map((exp, i) => (
            <View key={i} style={{ marginBottom: 10 }}>
              <Text style={{ fontSize: 12, fontWeight: 'bold' }}>{exp.title}</Text>
              <Text style={{ fontSize: 10, color: '#666', marginBottom: 4 }}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
              <Text style={styles.text}>{exp.points && exp.points.join("\n")}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export const SlantedTealCoverLetter: React.FC<{ data: CoverLetterData; color: ColorPalette }> = ({ data, color }) => {
  const styles = StyleSheet.create({
    page: { padding: 40, backgroundColor: '#FFFFFF' },
    header: { marginBottom: 30, paddingBottom: 20, borderBottom: `2 solid ${color.primary || '#006666'}` },
    name: { fontSize: 24, fontWeight: 'bold', color: color.primary || '#006666', marginBottom: 5 },
    jobTitle: { fontSize: 14, color: '#666' },
    contactInfo: { fontSize: 10, marginTop: 10, color: '#444' },
    content: { fontSize: 11, lineHeight: 1.6 },
    salutation: { marginBottom: 15, fontSize: 11 },
    paragraph: { marginBottom: 15, fontSize: 11 },
    signOff: { marginTop: 30, fontSize: 11 }
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.name || ""}</Text>
          <Text style={styles.jobTitle}>{data.jobTitle || ""}</Text>
          <Text style={styles.contactInfo}>{data.contact || ""} | {""}</Text>
        </View>
        <View style={styles.content}>
          <Text style={styles.salutation}>Dear {data.recipientName || 'Hiring Manager'},</Text>
          <Text style={styles.paragraph}>{data.bodyParagraphs && data.bodyParagraphs.join("\n\n")}</Text>
          <Text style={styles.signOff}>Sincerely,</Text>
          <Text style={styles.signOff}>{data.name || ""}</Text>
        </View>
      </Page>
    </Document>
  );
};

// ==========================================
// 2. MinimalistGold
// ==========================================
export const MinimalistGoldResume: React.FC<{ data: ResumeData; color: ColorPalette }> = ({ data, color }) => {
  const primary = color.primary || '#D4AF37'; // Gold
  const styles = StyleSheet.create({
    page: { padding: 30, backgroundColor: '#FAFAFA' },
    header: { alignItems: 'center', marginBottom: 20 },
    name: { fontSize: 28, fontWeight: 'bold', letterSpacing: 2 },
    jobTitle: { fontSize: 14, color: primary, marginTop: 5, letterSpacing: 1 },
    contact: { fontSize: 10, color: '#666', marginTop: 10, textAlign: 'center' },
    columns: { flexDirection: 'row' },
    leftCol: { width: '40%', paddingRight: 20 },
    rightCol: { width: '60%' },
    sectionTitle: { fontSize: 12, fontWeight: 'bold', color: primary, marginBottom: 10, marginTop: 15, textTransform: 'uppercase' },
    text: { fontSize: 10, lineHeight: 1.5, color: '#333' }
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.name?.toUpperCase()}</Text>
          <Text style={styles.jobTitle}>{data.jobTitle?.toUpperCase()}</Text>
          <Text style={styles.contact}>{data.contact || ""} • {""} • {""}</Text>
        </View>
        <View style={styles.columns}>
          <View style={styles.leftCol}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <Text style={styles.text}>{data.summary}</Text>
            
            <Text style={styles.sectionTitle}>Skills</Text>
            <Text style={styles.text}>{data.skills.join('\n')}</Text>
            
            {data.languages && data.languages.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Languages</Text>
                <Text style={styles.text}>{data.languages.join('\n')}</Text>
              </>
            )}
            
            {data.hobbies && data.hobbies.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>Hobbies</Text>
                <Text style={styles.text}>{data.hobbies.join('\n')}</Text>
              </>
            )}
          </View>
          <View style={styles.rightCol}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {data.experience.map((exp, i) => (
              <View key={i} style={{ marginBottom: 12 }}>
                <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{exp.title}</Text>
                <Text style={{ fontSize: 10, color: primary, marginBottom: 4 }}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
                <Text style={styles.text}>{exp.points && exp.points.join("\n")}</Text>
              </View>
            ))}
            
            <Text style={styles.sectionTitle}>Education</Text>
            {data.education.map((ed, i) => (
              <View key={i} style={{ marginBottom: 8 }}>
                <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{ed.degree}</Text>
                <Text style={styles.text}>{ed.school} | {ed.startDate} - {ed.endDate}</Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
};

export const MinimalistGoldCoverLetter: React.FC<{ data: CoverLetterData; color: ColorPalette }> = ({ data, color }) => {
  const primary = color.primary || '#D4AF37';
  const styles = StyleSheet.create({
    page: { padding: 40, backgroundColor: '#FAFAFA' },
    header: { alignItems: 'center', marginBottom: 40 },
    name: { fontSize: 24, fontWeight: 'bold', letterSpacing: 2 },
    jobTitle: { fontSize: 12, color: primary, marginTop: 5 },
    contact: { fontSize: 10, color: '#666', marginTop: 10 },
    content: { fontSize: 11, lineHeight: 1.6, color: '#333' }
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.name?.toUpperCase()}</Text>
          <Text style={styles.jobTitle}>{data.jobTitle?.toUpperCase()}</Text>
          <Text style={styles.contact}>{data.contact || ""} • {""}</Text>
        </View>
        <View style={styles.content}>
          <Text style={{marginBottom: 20}}>Dear {data.recipientName || 'Hiring Manager'},</Text>
          <Text style={{marginBottom: 20}}>{data.bodyParagraphs && data.bodyParagraphs.join("\n\n")}</Text>
          <Text style={{marginTop: 40}}>Best regards,</Text>
          <Text style={{marginTop: 10, fontWeight: 'bold'}}>{data.name || ""}</Text>
        </View>
      </Page>
    </Document>
  );
};

// ==========================================
// 3. NavyHeader
// ==========================================
export const NavyHeaderResume: React.FC<{ data: ResumeData; color: ColorPalette }> = ({ data, color }) => {
  const navy = color.primary || '#000080';
  const styles = StyleSheet.create({
    page: { backgroundColor: '#FFFFFF' },
    header: { backgroundColor: navy, padding: 30, color: '#FFF' },
    name: { fontSize: 28, fontWeight: 'bold' },
    jobTitle: { fontSize: 14, marginTop: 5, color: '#E0E0E0' },
    divider: { height: 5, backgroundColor: color.secondary || '#4da6ff' },
    main: { flexDirection: 'row', padding: 20 },
    leftCol: { width: '35%', paddingRight: 20, borderRight: '1 solid #EEE' },
    rightCol: { width: '65%', paddingLeft: 20 },
    sectionTitle: { fontSize: 14, fontWeight: 'bold', color: navy, marginBottom: 10, marginTop: 15 },
    text: { fontSize: 10, lineHeight: 1.5, color: '#333' }
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.name || ""}</Text>
          <Text style={styles.jobTitle}>{data.jobTitle || ""}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.main}>
          <View style={styles.leftCol}>
            <Text style={styles.sectionTitle}>CONTACT</Text>
            <Text style={styles.text}>{data.contact || ""}</Text>
            <Text style={styles.text}>{""}</Text>
            <Text style={styles.text}>{""}</Text>
            
            <Text style={styles.sectionTitle}>EDUCATION</Text>
            {data.education.map((ed, i) => (
              <View key={i} style={{ marginBottom: 10 }}>
                <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{ed.degree}</Text>
                <Text style={styles.text}>{ed.school}</Text>
                <Text style={styles.text}>{ed.startDate} - {ed.endDate}</Text>
              </View>
            ))}
            
            <Text style={styles.sectionTitle}>SKILLS</Text>
            <Text style={styles.text}>{data.skills.join('\n')}</Text>
            
            {data.languages && data.languages.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>LANGUAGES</Text>
                <Text style={styles.text}>{data.languages.join('\n')}</Text>
              </>
            )}
            
            {data.hobbies && data.hobbies.length > 0 && (
              <>
                <Text style={styles.sectionTitle}>HOBBIES</Text>
                <Text style={styles.text}>{data.hobbies.join('\n')}</Text>
              </>
            )}
          </View>
          <View style={styles.rightCol}>
            <Text style={styles.sectionTitle}>PROFILE</Text>
            <Text style={styles.text}>{data.summary}</Text>
            
            <Text style={styles.sectionTitle}>EXPERIENCE</Text>
            {data.experience.map((exp, i) => (
              <View key={i} style={{ marginBottom: 15 }}>
                <Text style={{ fontSize: 12, fontWeight: 'bold', color: navy }}>{exp.title}</Text>
                <Text style={{ fontSize: 10, fontStyle: 'italic', marginBottom: 5 }}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
                <Text style={styles.text}>{exp.points && exp.points.join("\n")}</Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
};

export const NavyHeaderCoverLetter: React.FC<{ data: CoverLetterData; color: ColorPalette }> = ({ data, color }) => {
  const navy = color.primary || '#000080';
  const styles = StyleSheet.create({
    page: { backgroundColor: '#FFFFFF' },
    header: { backgroundColor: navy, padding: 40, color: '#FFF' },
    name: { fontSize: 24, fontWeight: 'bold' },
    jobTitle: { fontSize: 14, marginTop: 5, color: '#E0E0E0' },
    divider: { height: 5, backgroundColor: color.secondary || '#4da6ff' },
    content: { padding: 40, fontSize: 11, lineHeight: 1.6, color: '#333' }
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.name || ""}</Text>
          <Text style={styles.jobTitle}>{data.jobTitle || ""}</Text>
          <Text style={{fontSize: 10, marginTop: 15, color: '#DDD'}}>{data.contact || ""} | {""}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.content}>
          <Text style={{marginBottom: 20}}>Dear {data.recipientName || 'Hiring Manager'},</Text>
          <Text style={{marginBottom: 20}}>{data.bodyParagraphs && data.bodyParagraphs.join("\n\n")}</Text>
          <Text style={{marginTop: 30}}>Sincerely,</Text>
          <Text style={{marginTop: 10, fontWeight: 'bold'}}>{data.name || ""}</Text>
        </View>
      </Page>
    </Document>
  );
};

// ==========================================
// 4. BlueCircle
// ==========================================
export const BlueCircleResume: React.FC<{ data: ResumeData; color: ColorPalette }> = ({ data, color }) => {
  const blue = color.primary || '#2980b9';
  const styles = StyleSheet.create({
    page: { backgroundColor: '#FFFFFF' },
    headerContainer: { flexDirection: 'row', height: 160 },
    blueBlock: { width: '35%', backgroundColor: blue, padding: 20, justifyContent: 'center', alignItems: 'center' },
    headerRight: { width: '65%', padding: 30, justifyContent: 'center' },
    photo: { width: 100, height: 100, borderRadius: 50 },
    name: { fontSize: 26, fontWeight: 'bold', color: '#333' },
    jobTitle: { fontSize: 14, color: blue, marginTop: 5 },
    main: { flexDirection: 'row', padding: 20 },
    leftCol: { width: '35%', paddingRight: 15 },
    rightCol: { width: '65%', paddingLeft: 15 },
    sectionTitle: { fontSize: 14, fontWeight: 'bold', color: blue, borderBottom: `2 solid ${blue}`, marginBottom: 10, paddingBottom: 5 },
    text: { fontSize: 10, lineHeight: 1.5, color: '#444' }
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.headerContainer}>
          <View style={styles.blueBlock}>
            {data.photoBase64 ? (
              <Image src={data.photoBase64} style={styles.photo} />
            ) : (
              <View style={{...styles.photo, backgroundColor: '#FFF', justifyContent: 'center', alignItems: 'center'}}>
                <Text style={{fontSize: 24, color: blue}}>{data.name.charAt(0)}</Text>
              </View>
            )}
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.name}>{data.name || ""}</Text>
            <Text style={styles.jobTitle}>{data.jobTitle || ""}</Text>
            <Text style={{...styles.text, marginTop: 10}}>{data.contact || ""} | {""}</Text>
          </View>
        </View>
        <View style={styles.main}>
          <View style={styles.leftCol}>
            <Text style={styles.sectionTitle}>CONTACT</Text>
            <Text style={styles.text}>{""}</Text>
            <Text style={styles.text}>{""}</Text>
            <Text style={styles.text}>{data.contact || ""}</Text>
            
            <View style={{marginTop: 20}}>
              <Text style={styles.sectionTitle}>EDUCATION</Text>
              {data.education.map((ed, i) => (
                <View key={i} style={{ marginBottom: 10 }}>
                  <Text style={{ fontSize: 11, fontWeight: 'bold' }}>{ed.degree}</Text>
                  <Text style={styles.text}>{ed.school}</Text>
                  <Text style={{ fontSize: 9, color: '#666' }}>{ed.startDate} - {ed.endDate}</Text>
                </View>
              ))}
            </View>
            
            <View style={{marginTop: 20}}>
              <Text style={styles.sectionTitle}>SKILLS</Text>
              {data.skills.map((skill, i) => (
                <Text key={i} style={styles.text}>• {skill}</Text>
              ))}
            </View>
            
            {data.languages && data.languages.length > 0 && (
              <View style={{marginTop: 20}}>
                <Text style={styles.sectionTitle}>LANGUAGES</Text>
                {data.languages.map((lang, i) => (
                  <Text key={i} style={styles.text}>• {lang}</Text>
                ))}
              </View>
            )}
            
            {data.hobbies && data.hobbies.length > 0 && (
              <View style={{marginTop: 20}}>
                <Text style={styles.sectionTitle}>HOBBIES</Text>
                {data.hobbies.map((hobby, i) => (
                  <Text key={i} style={styles.text}>• {hobby}</Text>
                ))}
              </View>
            )}
          </View>
          <View style={styles.rightCol}>
            <Text style={styles.sectionTitle}>PROFILE</Text>
            <Text style={styles.text}>{data.summary}</Text>
            
            <View style={{marginTop: 20}}>
              <Text style={styles.sectionTitle}>EXPERIENCE</Text>
              {data.experience.map((exp, i) => (
                <View key={i} style={{ marginBottom: 15 }}>
                  <Text style={{ fontSize: 12, fontWeight: 'bold' }}>{exp.title}</Text>
                  <Text style={{ fontSize: 10, color: blue, marginBottom: 5 }}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
                  <Text style={styles.text}>{exp.points && exp.points.join("\n")}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

export const BlueCircleCoverLetter: React.FC<{ data: CoverLetterData; color: ColorPalette }> = ({ data, color }) => {
  const blue = color.primary || '#2980b9';
  const styles = StyleSheet.create({
    page: { backgroundColor: '#FFFFFF' },
    headerContainer: { flexDirection: 'row', height: 120 },
    blueBlock: { width: '35%', backgroundColor: blue, justifyContent: 'center', alignItems: 'center' },
    headerRight: { width: '65%', padding: 20, justifyContent: 'center' },
    name: { fontSize: 24, fontWeight: 'bold', color: '#333' },
    jobTitle: { fontSize: 12, color: blue, marginTop: 5 },
    content: { padding: 40, fontSize: 11, lineHeight: 1.6, color: '#444' }
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.headerContainer}>
          <View style={styles.blueBlock}>
            <Text style={{color: '#FFF', fontSize: 10, textAlign: 'center', padding: 20}}>
              {data.contact || ""}{'\n'}{""}
            </Text>
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.name}>{data.name || ""}</Text>
            <Text style={styles.jobTitle}>{data.jobTitle || ""}</Text>
          </View>
        </View>
        <View style={styles.content}>
          <Text style={{marginBottom: 15}}>Dear {data.recipientName || 'Hiring Manager'},</Text>
          <Text style={{marginBottom: 15}}>{data.bodyParagraphs && data.bodyParagraphs.join("\n\n")}</Text>
          <Text style={{marginTop: 25}}>Best regards,</Text>
          <Text style={{marginTop: 10, fontWeight: 'bold', color: blue}}>{data.name || ""}</Text>
        </View>
      </Page>
    </Document>
  );
};

// ==========================================
// 5. DarkSlate
// ==========================================
export const DarkSlateResume: React.FC<{ data: ResumeData; color: ColorPalette }> = ({ data, color }) => {
  const dark = color.primary || '#1a1a1a';
  const accent = color.secondary || '#95a5a6';
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', backgroundColor: dark, color: '#E0E0E0' },
    leftCol: { width: '35%', padding: 25, backgroundColor: '#2c3e50' },
    rightCol: { width: '65%', padding: 25 },
    name: { fontSize: 28, fontWeight: 'bold', color: '#FFF' },
    jobTitle: { fontSize: 14, color: accent, marginTop: 5, marginBottom: 20 },
    sectionTitle: { fontSize: 14, fontWeight: 'bold', color: '#FFF', borderBottom: `1 solid ${accent}`, paddingBottom: 5, marginBottom: 15, marginTop: 15 },
    text: { fontSize: 10, lineHeight: 1.6, color: '#DDD' }
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.leftCol}>
          {data.photoBase64 && <Image src={data.photoBase64} style={{width: 100, height: 100, borderRadius: 50, marginBottom: 20, alignSelf: 'center'}} />}
          <Text style={styles.sectionTitle}>ABOUT ME</Text>
          <Text style={styles.text}>{data.summary}</Text>
          
          <Text style={styles.sectionTitle}>CONTACT</Text>
          <Text style={styles.text}>{data.contact || ""}</Text>
          <Text style={styles.text}>{""}</Text>
          <Text style={styles.text}>{""}</Text>
          
          <Text style={styles.sectionTitle}>SKILLS</Text>
          {data.skills.map((skill, i) => (
            <Text key={i} style={styles.text}>• {skill}</Text>
          ))}
          
          {data.languages && data.languages.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>LANGUAGES</Text>
              {data.languages.map((lang, i) => (
                <Text key={i} style={styles.text}>• {lang}</Text>
              ))}
            </>
          )}
          
          {data.hobbies && data.hobbies.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>HOBBIES</Text>
              {data.hobbies.map((hobby, i) => (
                <Text key={i} style={styles.text}>• {hobby}</Text>
              ))}
            </>
          )}
        </View>
        <View style={styles.rightCol}>
          <Text style={styles.name}>{data.name || ""}</Text>
          <Text style={styles.jobTitle}>{data.jobTitle || ""}</Text>
          
          <Text style={styles.sectionTitle}>EXPERIENCE</Text>
          {data.experience.map((exp, i) => (
            <View key={i} style={{ marginBottom: 15 }}>
              <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#FFF' }}>{exp.title}</Text>
              <Text style={{ fontSize: 10, color: accent, marginBottom: 5 }}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
              <Text style={styles.text}>{exp.points && exp.points.join("\n")}</Text>
            </View>
          ))}
          
          <Text style={styles.sectionTitle}>EDUCATION</Text>
          {data.education.map((ed, i) => (
            <View key={i} style={{ marginBottom: 10 }}>
              <Text style={{ fontSize: 12, fontWeight: 'bold', color: '#FFF' }}>{ed.degree}</Text>
              <Text style={styles.text}>{ed.school}</Text>
              <Text style={{ fontSize: 9, color: accent }}>{ed.startDate} - {ed.endDate}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export const DarkSlateCoverLetter: React.FC<{ data: CoverLetterData; color: ColorPalette }> = ({ data, color }) => {
  const dark = color.primary || '#1a1a1a';
  const accent = color.secondary || '#95a5a6';
  const styles = StyleSheet.create({
    page: { padding: 40, backgroundColor: dark, color: '#E0E0E0' },
    header: { borderBottom: `2 solid ${accent}`, paddingBottom: 20, marginBottom: 30 },
    name: { fontSize: 24, fontWeight: 'bold', color: '#FFF' },
    jobTitle: { fontSize: 14, color: accent, marginTop: 5 },
    contact: { fontSize: 10, marginTop: 10, color: '#BBB' },
    content: { fontSize: 11, lineHeight: 1.6, color: '#DDD' }
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.name || ""}</Text>
          <Text style={styles.jobTitle}>{data.jobTitle || ""}</Text>
          <Text style={styles.contact}>{data.contact || ""} • {""}</Text>
        </View>
        <View style={styles.content}>
          <Text style={{marginBottom: 15}}>Dear {data.recipientName || 'Hiring Manager'},</Text>
          <Text style={{marginBottom: 15}}>{data.bodyParagraphs && data.bodyParagraphs.join("\n\n")}</Text>
          <Text style={{marginTop: 30}}>Best regards,</Text>
          <Text style={{marginTop: 10, fontWeight: 'bold', color: '#FFF'}}>{data.name || ""}</Text>
        </View>
      </Page>
    </Document>
  );
};
