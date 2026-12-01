import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';
import { ResumeData, ColorPalette } from '@/lib/types';

// We use standard built-in PDF fonts (Helvetica, Times-Roman) guarantees perfect rendering offline.

const SectionHeader = ({ title, color, style = {}, noBorder = false }: { title: string, color: string, style?: any, noBorder?: boolean }) => (
  <View style={{ borderBottom: noBorder ? 'none' : `1px solid ${color}`, paddingBottom: 4, marginBottom: 8, ...style }}>
    <Text style={{ fontFamily: 'Times-Roman', fontSize: 13, fontWeight: 'bold', color, letterSpacing: 1 }}>{title.toUpperCase()}</Text>
  </View>
);

const ExperienceItem = ({ exp, primaryColor, textColor = '#333', subTextColor = '#666' }: { exp: any, primaryColor: string, textColor?: string, subTextColor?: string }) => (
  <View style={{ marginBottom: 12 }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 }}>
      <Text style={{ fontFamily: 'Helvetica', fontSize: 11, fontWeight: 'bold', color: primaryColor }}>{exp.title}</Text>
      <Text style={{ fontFamily: 'Helvetica', fontSize: 9, color: subTextColor }}>{exp.startDate} - {exp.endDate}</Text>
    </View>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
      <Text style={{ fontFamily: 'Helvetica', fontSize: 10, color: textColor, fontWeight: 'bold' }}>{exp.company}</Text>
      <Text style={{ fontFamily: 'Helvetica', fontSize: 9, color: subTextColor }}>{exp.location}</Text>
    </View>
    {exp.points.map((pt: string, i: number) => (
      <View key={i} style={{ flexDirection: 'row', marginBottom: 2, paddingLeft: 4 }}>
        <Text style={{ width: 10, fontSize: 9, color: subTextColor }}>•</Text>
        <Text style={{ flex: 1, fontFamily: 'Helvetica', fontSize: 9, color: textColor, lineHeight: 1.4 }}>{pt}</Text>
      </View>
    ))}
  </View>
);

const EducationItem = ({ edu, primaryColor, textColor = '#333', subTextColor = '#666' }: { edu: any, primaryColor: string, textColor?: string, subTextColor?: string }) => (
  <View style={{ marginBottom: 8 }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 }}>
      <Text style={{ fontFamily: 'Helvetica', fontSize: 10, fontWeight: 'bold', color: primaryColor }}>{edu.degree}</Text>
      <Text style={{ fontFamily: 'Helvetica', fontSize: 9, color: subTextColor }}>{edu.year}</Text>
    </View>
    <Text style={{ fontFamily: 'Helvetica', fontSize: 9, color: textColor }}>{edu.school}</Text>
  </View>
);

// --- TEMPLATE 1: DARK PROFESSIONAL ---
export const DarkProfessionalTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { padding: 40, fontFamily: 'Helvetica', backgroundColor: '#1A1A1A' },
    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, borderBottom: '1px solid #333', paddingBottom: 20 },
    name: { fontFamily: 'Times-Roman', fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
    contact: { fontSize: 9, color: '#A3A3A3', marginTop: 4 },
    summary: { fontSize: 10, color: '#D4D4D4', lineHeight: 1.5, marginBottom: 20 },
    sectionTitle: { fontSize: 12, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 10, letterSpacing: 1 },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          {data.photoBase64 && <Image src={data.photoBase64} style={{ width: 60, height: 60, borderRadius: 30, marginRight: 20 }} />}
          <View>
            <Text style={styles.name}>{data.name}</Text>
            <Text style={{ fontFamily: 'Helvetica', fontSize: 12, color: colors.primary }}>{data.contact.split('|')[0] || 'Professional'}</Text>
            <Text style={styles.contact}>{data.contact}</Text>
          </View>
        </View>

        {data.summary && (
          <View>
            <Text style={styles.sectionTitle}>PROFILE</Text>
            <Text style={styles.summary}>{data.summary}</Text>
          </View>
        )}

        {data.experience.length > 0 && (
          <View style={{ marginTop: 10 }}>
            <Text style={styles.sectionTitle}>EXPERIENCE</Text>
            {data.experience.map((exp, i) => <ExperienceItem key={i} exp={exp} primaryColor={colors.primary} textColor="#E5E5E5" subTextColor="#A3A3A3" />)}
          </View>
        )}

        <View style={{ flexDirection: 'row', marginTop: 10, gap: 20 }}>
          <View style={{ flex: 1 }}>
            {data.education.length > 0 && (
              <View>
                <Text style={styles.sectionTitle}>EDUCATION</Text>
                {data.education.map((edu, i) => <EducationItem key={i} edu={edu} primaryColor={colors.primary} textColor="#E5E5E5" subTextColor="#A3A3A3" />)}
              </View>
            )}
          </View>
          <View style={{ flex: 1 }}>
            {data.skills.length > 0 && (
              <View>
                <Text style={styles.sectionTitle}>SKILLS</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                  {data.skills.map((s, i) => (
                    <Text key={i} style={{ fontSize: 9, color: '#1A1A1A', backgroundColor: '#FFFFFF', padding: '3 6', borderRadius: 2 }}>{s}</Text>
                  ))}
                </View>
              </View>
            )}
            {data.languages && data.languages.length > 0 && (
              <View style={{ marginTop: 10 }}>
                <Text style={styles.sectionTitle}>LANGUAGES</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                  {data.languages.map((s, i) => (
                    <Text key={i} style={{ fontSize: 9, color: '#1A1A1A', backgroundColor: '#FFFFFF', padding: '3 6', borderRadius: 2 }}>{s}</Text>
                  ))}
                </View>
              </View>
            )}
            {data.hobbies && data.hobbies.length > 0 && (
              <View style={{ marginTop: 10 }}>
                <Text style={styles.sectionTitle}>HOBBIES</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                  {data.hobbies.map((s, i) => (
                    <Text key={i} style={{ fontSize: 9, color: '#1A1A1A', backgroundColor: '#FFFFFF', padding: '3 6', borderRadius: 2 }}>{s}</Text>
                  ))}
                </View>
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};

// --- TEMPLATE 2: BOLD SIDEBAR (Nina Lane Style) ---
export const BoldSidebarTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: colors.primary, padding: 30, color: colors.primaryText },
    main: { width: '65%', padding: 30 },
    name: { fontFamily: 'Helvetica', fontSize: 26, fontWeight: 'bold', marginBottom: 4, color: '#111827' },
    title: { fontSize: 12, color: '#4B5563', marginBottom: 20 },
    sidebarHeader: { fontSize: 12, fontWeight: 'bold', borderBottom: `1px solid ${colors.primaryText}`, paddingBottom: 4, marginBottom: 12, marginTop: 24, color: colors.primaryText, textTransform: 'uppercase' },
    contactItem: { fontSize: 9, marginBottom: 6, color: colors.primaryText },
    skill: { fontSize: 9, marginBottom: 4, color: colors.primaryText },
    summary: { fontSize: 10, color: '#4B5563', lineHeight: 1.6, marginBottom: 20 },
  });

  const contactParts = data.contact.split('|').map(s => s.trim());

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          {data.photoBase64 && <Image src={data.photoBase64} style={{ width: 90, height: 90, borderRadius: 45, marginBottom: 20, alignSelf: 'center', border: '3px solid white' }} />}
          
          <Text style={styles.sidebarHeader}>CONTACT</Text>
          {contactParts.map((pt, i) => <Text key={i} style={styles.contactItem}>{pt}</Text>)}
          
          {data.skills.length > 0 && (
            <View>
              <Text style={styles.sidebarHeader}>SKILLS</Text>
              {data.skills.map((s, i) => <Text key={i} style={styles.skill}>• {s}</Text>)}
            </View>
          )}

          {data.languages && data.languages.length > 0 && (
            <View>
              <Text style={styles.sidebarHeader}>LANGUAGES</Text>
              {data.languages.map((s, i) => <Text key={i} style={styles.skill}>• {s}</Text>)}
            </View>
          )}

          {data.hobbies && data.hobbies.length > 0 && (
            <View>
              <Text style={styles.sidebarHeader}>HOBBIES</Text>
              {data.hobbies.map((s, i) => <Text key={i} style={styles.skill}>• {s}</Text>)}
            </View>
          )}

          {data.education.length > 0 && (
            <View>
              <Text style={styles.sidebarHeader}>EDUCATION</Text>
              {data.education.map((edu, i) => (
                <View key={i} style={{ marginBottom: 10 }}>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', color: colors.primaryText }}>{edu.degree}</Text>
                  <Text style={{ fontSize: 9, color: colors.primaryText, opacity: 0.8 }}>{edu.school}</Text>
                  <Text style={{ fontSize: 9, color: colors.primaryText, opacity: 0.8 }}>{edu.year}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.main}>
          <Text style={styles.name}>{data.name?.toUpperCase()}</Text>
          <Text style={styles.title}>PROFESSIONAL</Text>
          
          {data.summary && (
            <View style={{ marginTop: 10 }}>
              <SectionHeader title="Profile" color="#111827" noBorder />
              <Text style={styles.summary}>{data.summary}</Text>
            </View>
          )}

          {data.experience.length > 0 && (
            <View style={{ marginTop: 10 }}>
              <SectionHeader title="Experience" color="#111827" noBorder />
              {data.experience.map((exp, i) => <ExperienceItem key={i} exp={exp} primaryColor="#111827" textColor="#374151" subTextColor="#6B7280" />)}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};

// --- TEMPLATE 3: CORPORATE NAVY ---
export const CorporateNavyTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: colors.primary, padding: 30, color: colors.primaryText },
    main: { width: '65%', padding: '40 30' },
    name: { fontFamily: 'Times-Roman', fontSize: 24, fontWeight: 'bold', color: colors.primaryText, marginBottom: 4 },
    title: { fontSize: 11, color: colors.primaryText, opacity: 0.8, marginBottom: 20 },
    sidebarHeader: { fontSize: 11, fontWeight: 'bold', borderBottom: `1px solid ${colors.primaryText}`, paddingBottom: 6, marginBottom: 12, marginTop: 24, color: colors.primaryText, textTransform: 'uppercase', letterSpacing: 1 },
    contactItem: { fontSize: 9, marginBottom: 8, color: colors.primaryText, opacity: 0.9 },
    skill: { fontSize: 9, marginBottom: 6, color: colors.primaryText, opacity: 0.9 },
    summary: { fontSize: 10, color: '#334155', lineHeight: 1.6, marginBottom: 25 },
  });

  const contactParts = data.contact.split('|').map(s => s.trim());

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          {data.photoBase64 && <Image src={data.photoBase64} style={{ width: 100, height: 100, borderRadius: 50, marginBottom: 20, alignSelf: 'center' }} />}
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.title}>Software Engineer</Text>
          
          <Text style={styles.sidebarHeader}>CONTACT</Text>
          {contactParts.map((pt, i) => <Text key={i} style={styles.contactItem}>{pt}</Text>)}
          
          {data.skills.length > 0 && (
            <View>
              <Text style={styles.sidebarHeader}>SKILLS</Text>
              {data.skills.map((s, i) => <Text key={i} style={styles.skill}>. {s}</Text>)}
            </View>
          )}

          {data.languages && data.languages.length > 0 && (
            <View>
              <Text style={styles.sidebarHeader}>LANGUAGES</Text>
              {data.languages.map((s, i) => <Text key={i} style={styles.skill}>. {s}</Text>)}
            </View>
          )}

          {data.hobbies && data.hobbies.length > 0 && (
            <View>
              <Text style={styles.sidebarHeader}>HOBBIES</Text>
              {data.hobbies.map((s, i) => <Text key={i} style={styles.skill}>. {s}</Text>)}
            </View>
          )}
        </View>

        <View style={styles.main}>
          {data.summary && (
            <View>
              <SectionHeader title="PROFILE" color={colors.primary} noBorder />
              <Text style={styles.summary}>{data.summary}</Text>
            </View>
          )}

          {data.experience.length > 0 && (
            <View>
              <SectionHeader title="WORK EXPERIENCE" color={colors.primary} noBorder />
              {data.experience.map((exp, i) => <ExperienceItem key={i} exp={exp} primaryColor={colors.primary} textColor="#334155" subTextColor="#64748B" />)}
            </View>
          )}

          {data.education.length > 0 && (
            <View style={{ marginTop: 10 }}>
              <SectionHeader title="EDUCATION" color={colors.primary} noBorder />
              {data.education.map((edu, i) => <EducationItem key={i} edu={edu} primaryColor={colors.primary} textColor="#334155" subTextColor="#64748B" />)}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};

// --- TEMPLATE 4: MINIMAL ---
export const MinimalTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { padding: '40 50', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    header: { borderBottom: '2px solid #111', paddingBottom: 15, marginBottom: 20 },
    name: { fontSize: 32, fontWeight: 'bold', color: '#111', letterSpacing: -1, marginBottom: 5 },
    contact: { fontSize: 9, color: '#666' },
    summary: { fontSize: 10, color: '#333', lineHeight: 1.5, marginBottom: 20 },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.contact}>{data.contact}</Text>
        </View>

        {data.summary && (
          <View>
            <Text style={styles.summary}>{data.summary}</Text>
          </View>
        )}

        <View style={{ flexDirection: 'row', gap: 30 }}>
          <View style={{ width: '30%' }}>
            {data.skills.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <SectionHeader title="Skills" color="#111" />
                {data.skills.map((s, i) => <Text key={i} style={{ fontSize: 9, color: '#444', marginBottom: 4 }}>{s}</Text>)}
              </View>
            )}
            {data.languages && data.languages.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <SectionHeader title="Languages" color="#111" />
                {data.languages.map((s, i) => <Text key={i} style={{ fontSize: 9, color: '#444', marginBottom: 4 }}>{s}</Text>)}
              </View>
            )}
            {data.hobbies && data.hobbies.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <SectionHeader title="Hobbies" color="#111" />
                {data.hobbies.map((s, i) => <Text key={i} style={{ fontSize: 9, color: '#444', marginBottom: 4 }}>{s}</Text>)}
              </View>
            )}
            {data.education.length > 0 && (
              <View>
                <SectionHeader title="Education" color="#111" />
                {data.education.map((edu, i) => (
                  <View key={i} style={{ marginBottom: 8 }}>
                    <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#111' }}>{edu.degree}</Text>
                    <Text style={{ fontSize: 9, color: '#666' }}>{edu.school}</Text>
                    <Text style={{ fontSize: 8, color: '#999' }}>{edu.year}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
          <View style={{ width: '70%' }}>
            {data.experience.length > 0 && (
              <View>
                <SectionHeader title="Experience" color="#111" />
                {data.experience.map((exp, i) => <ExperienceItem key={i} exp={exp} primaryColor="#111" />)}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};

// --- COVER LETTER TEMPLATES ---

export const DarkProfessionalCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { padding: 40, fontFamily: 'Helvetica', backgroundColor: '#1A1A1A', color: '#E5E5E5' },
    header: { marginBottom: 40, borderBottom: '1px solid #333', paddingBottom: 20 },
    name: { fontFamily: 'Times-Roman', fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
    body: { fontSize: 11, lineHeight: 1.6, color: '#D4D4D4', marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.recipientName}</Text>
          <Text style={{ fontSize: 11, color: colors.primary }}>{data.recipientTitle}</Text>
          <Text style={{ fontSize: 10, color: '#A3A3A3', marginTop: 4 }}>{data.companyName}</Text>
          <Text style={{ fontSize: 10, color: '#A3A3A3', marginTop: 4 }}>{data.date}</Text>
        </View>
        <Text style={styles.body}>{data.greeting}</Text>
        {data.bodyParagraphs.map((p: string, i: number) => (
          <Text key={i} style={styles.body}>{p}</Text>
        ))}
        <Text style={{ ...styles.body, marginTop: 20 }}>{data.signOff}</Text>
      </Page>
    </Document>
  );
};

export const BoldSidebarCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: colors.primary, padding: 30, color: colors.primaryText },
    main: { width: '65%', padding: '50 40' },
    date: { fontSize: 10, color: colors.primaryText, marginBottom: 20, opacity: 0.9 },
    recipientHeader: { fontSize: 14, fontWeight: 'bold', color: colors.primaryText, marginBottom: 4 },
    body: { fontSize: 11, color: '#4B5563', lineHeight: 1.6, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          <Text style={styles.date}>{data.date}</Text>
          <Text style={{ fontSize: 10, color: colors.primaryText, marginBottom: 10, opacity: 0.8 }}>TO</Text>
          <Text style={styles.recipientHeader}>{data.recipientName}</Text>
          <Text style={{ fontSize: 11, color: colors.primaryText, marginBottom: 4 }}>{data.recipientTitle}</Text>
          <Text style={{ fontSize: 11, color: colors.primaryText }}>{data.companyName}</Text>
        </View>
        <View style={styles.main}>
          <Text style={styles.body}>{data.greeting}</Text>
          {data.bodyParagraphs.map((p: string, i: number) => (
            <Text key={i} style={styles.body}>{p}</Text>
          ))}
          <Text style={{ ...styles.body, marginTop: 20 }}>{data.signOff}</Text>
        </View>
      </Page>
    </Document>
  );
};

export const CorporateNavyCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { padding: '50 50', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    header: { marginBottom: 30 },
    recipientName: { fontFamily: 'Times-Roman', fontSize: 16, fontWeight: 'bold', color: colors.primary, marginBottom: 4 },
    date: { fontSize: 10, color: '#64748B', marginBottom: 20 },
    body: { fontSize: 11, color: '#334155', lineHeight: 1.6, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.date}>{data.date}</Text>
          <Text style={styles.recipientName}>{data.recipientName}</Text>
          <Text style={{ fontSize: 11, color: '#475569', marginBottom: 2 }}>{data.recipientTitle}</Text>
          <Text style={{ fontSize: 11, color: '#475569' }}>{data.companyName}</Text>
        </View>
        <Text style={styles.body}>{data.greeting}</Text>
        {data.bodyParagraphs.map((p: string, i: number) => (
          <Text key={i} style={styles.body}>{p}</Text>
        ))}
        <Text style={{ ...styles.body, marginTop: 20 }}>{data.signOff}</Text>
      </Page>
    </Document>
  );
};

export const MinimalCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { padding: '50 60', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    header: { borderBottom: '2px solid #111', paddingBottom: 20, marginBottom: 30 },
    date: { fontSize: 10, color: '#666', marginBottom: 20 },
    body: { fontSize: 11, color: '#333', lineHeight: 1.6, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.date}>{data.date}</Text>
          <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#111', marginBottom: 4 }}>{data.recipientName}</Text>
          <Text style={{ fontSize: 11, color: '#444' }}>{data.recipientTitle}</Text>
          <Text style={{ fontSize: 11, color: '#444' }}>{data.companyName}</Text>
        </View>
        <Text style={styles.body}>{data.greeting}</Text>
        {data.bodyParagraphs.map((p: string, i: number) => (
          <Text key={i} style={styles.body}>{p}</Text>
        ))}
        <Text style={{ ...styles.body, marginTop: 20 }}>{data.signOff}</Text>
      </Page>
    </Document>
  );
};

// --- NEW TEMPLATE 1: MODERN HEADER (Image 1 style) ---
export const ModernHeaderTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { fontFamily: 'Helvetica', backgroundColor: '#FFFFFF', paddingTop: 90 },
    header: { position: 'absolute', top: 0, left: 0, right: 0, height: 120, backgroundColor: colors.primary, flexDirection: 'row', alignItems: 'center', paddingLeft: 160 },
    name: { fontFamily: 'Times-Roman', fontSize: 32, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
    title: { fontSize: 14, color: '#E2E8F0' },
    photoContainer: { position: 'absolute', top: 40, left: 30, width: 110, height: 110, borderRadius: 55, backgroundColor: '#FFFFFF', padding: 5 },
    photo: { width: 100, height: 100, borderRadius: 50 },
    columns: { flexDirection: 'row', flex: 1, marginTop: 40 },
    leftCol: { width: '35%', backgroundColor: '#F1F5F9', padding: '50 20 20 20' },
    rightCol: { width: '65%', padding: '30 30' },
    sectionTitleLeft: { fontSize: 14, fontWeight: 'bold', color: colors.primary, marginBottom: 10, borderBottom: `2px solid ${colors.primary}`, paddingBottom: 4 },
    sectionTitleRight: { fontSize: 16, fontWeight: 'bold', color: colors.primary, marginBottom: 15, borderBottom: `2px solid ${colors.primary}`, paddingBottom: 4 },
    textLeft: { fontSize: 9, color: '#334155', marginBottom: 8, lineHeight: 1.4 },
    timelineItem: { position: 'relative', paddingLeft: 15, marginBottom: 15, borderLeft: `1px solid ${colors.primary}` },
    timelineDot: { position: 'absolute', left: -4, top: 2, width: 7, height: 7, borderRadius: 3.5, backgroundColor: colors.primary },
    titleRight: { fontSize: 11, fontWeight: 'bold', color: '#0F172A', marginBottom: 2 },
    subtitleRight: { fontSize: 9, color: '#64748B', marginBottom: 4, textTransform: 'uppercase' },
    pointsRight: { fontSize: 9, color: '#334155', lineHeight: 1.5, marginBottom: 2 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.name}>{data.name}</Text>
            <Text style={styles.title}>{data.contact.split('|')[0] || 'Professional'}</Text>
          </View>
        </View>
        {data.photoBase64 && (
          <View style={styles.photoContainer}>
            <Image src={data.photoBase64} style={styles.photo} />
          </View>
        )}
        <View style={styles.columns}>
          <View style={styles.leftCol}>
            {data.summary && (
              <View style={{ marginBottom: 20 }}>
                <Text style={styles.sectionTitleLeft}>About Me</Text>
                <Text style={styles.textLeft}>{data.summary}</Text>
              </View>
            )}
            <View style={{ marginBottom: 20 }}>
              <Text style={styles.sectionTitleLeft}>Contact</Text>
              {data.contact.split('|').map((c, i) => <Text key={i} style={styles.textLeft}>{c.trim()}</Text>)}
            </View>
            {data.skills.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <Text style={styles.sectionTitleLeft}>Skills</Text>
                {data.skills.map((s, i) => <Text key={i} style={styles.textLeft}>• {s}</Text>)}
              </View>
            )}
            {data.languages && data.languages.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <Text style={styles.sectionTitleLeft}>Languages</Text>
                {data.languages.map((s, i) => <Text key={i} style={styles.textLeft}>• {s}</Text>)}
              </View>
            )}
            {data.hobbies && data.hobbies.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <Text style={styles.sectionTitleLeft}>Hobbies</Text>
                {data.hobbies.map((s, i) => <Text key={i} style={styles.textLeft}>• {s}</Text>)}
              </View>
            )}
          </View>
          <View style={styles.rightCol}>
            {data.education.length > 0 && (
              <View style={{ marginBottom: 20 }}>
                <Text style={styles.sectionTitleRight}>Education</Text>
                {data.education.map((edu, i) => (
                  <View key={i} style={styles.timelineItem}>
                    <View style={styles.timelineDot} />
                    <Text style={styles.titleRight}>{edu.year}</Text>
                    <Text style={styles.subtitleRight}>{edu.school}</Text>
                    <Text style={styles.textLeft}>{edu.degree}</Text>
                  </View>
                ))}
              </View>
            )}
            {data.experience.length > 0 && (
              <View>
                <Text style={styles.sectionTitleRight}>Experience</Text>
                {data.experience.map((exp, i) => (
                  <View key={i} style={styles.timelineItem}>
                    <View style={styles.timelineDot} />
                    <Text style={styles.titleRight}>{exp.startDate} - {exp.endDate}</Text>
                    <Text style={styles.subtitleRight}>{exp.title} | {exp.company}</Text>
                    {exp.points.map((pt: string, idx: number) => (
                      <View key={idx} style={{ flexDirection: 'row', marginBottom: 2 }}>
                        <Text style={{ width: 10, fontSize: 9, color: '#334155' }}>•</Text>
                        <Text style={{ flex: 1, ...styles.pointsRight }}>{pt}</Text>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};

// --- NEW TEMPLATE 2: CLASSIC SIDEBAR (Image 2 style) ---
export const ClassicSidebarTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: colors.primary, padding: '40 20', color: colors.primaryText },
    main: { width: '65%', padding: '40 30' },
    name: { fontSize: 28, fontWeight: 'bold', color: colors.primary, marginBottom: 4, textTransform: 'uppercase' },
    title: { fontSize: 12, color: '#4B5563', marginBottom: 20, letterSpacing: 2, textTransform: 'uppercase' },
    summary: { fontSize: 9, color: '#4B5563', lineHeight: 1.6, marginBottom: 30 },
    sectionTitleLeft: { fontSize: 12, fontWeight: 'bold', color: colors.primaryText, marginBottom: 12, borderBottom: `1px solid ${colors.primaryText}`, paddingBottom: 4, letterSpacing: 1, textTransform: 'uppercase' },
    sectionTitleRight: { fontSize: 14, fontWeight: 'bold', color: colors.primary, marginBottom: 20, borderBottom: '1px solid #CBD5E1', paddingBottom: 4, letterSpacing: 1, textTransform: 'uppercase' },
    textLeft: { fontSize: 9, color: colors.primaryText, marginBottom: 8, opacity: 0.9 },
    timelineItem: { position: 'relative', paddingLeft: 20, marginBottom: 20, borderLeft: '1px solid #CBD5E1' },
    timelineDot: { position: 'absolute', left: -4, top: 2, width: 7, height: 7, borderRadius: 3.5, backgroundColor: 'white', border: `2px solid ${colors.primary}` },
    expTitle: { fontSize: 11, fontWeight: 'bold', color: '#111827', marginBottom: 2 },
    expSub: { fontSize: 9, color: '#64748B', marginBottom: 6 },
    expPoint: { fontSize: 9, color: '#4B5563', lineHeight: 1.5, marginBottom: 2 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          {data.photoBase64 && <Image src={data.photoBase64} style={{ width: 120, height: 120, borderRadius: 60, alignSelf: 'center', marginBottom: 30 }} />}
          
          <Text style={styles.sectionTitleLeft}>Contact</Text>
          {data.contact.split('|').map((c, i) => <Text key={i} style={styles.textLeft}>{c.trim()}</Text>)}
          
          {data.education.length > 0 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sectionTitleLeft}>Education</Text>
              {data.education.map((edu, i) => (
                <View key={i} style={{ marginBottom: 10 }}>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', color: colors.primaryText }}>{edu.degree}</Text>
                  <Text style={{ fontSize: 9, color: colors.primaryText, opacity: 0.8 }}>{edu.school}</Text>
                  <Text style={{ fontSize: 9, color: colors.primaryText, opacity: 0.8 }}>{edu.year}</Text>
                </View>
              ))}
            </View>
          )}

          {data.skills.length > 0 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sectionTitleLeft}>Skills</Text>
              {data.skills.map((s, i) => <Text key={i} style={styles.textLeft}>. {s}</Text>)}
            </View>
          )}

          {data.languages && data.languages.length > 0 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sectionTitleLeft}>Languages</Text>
              {data.languages.map((s, i) => <Text key={i} style={styles.textLeft}>. {s}</Text>)}
            </View>
          )}

          {data.hobbies && data.hobbies.length > 0 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sectionTitleLeft}>Hobbies</Text>
              {data.hobbies.map((s, i) => <Text key={i} style={styles.textLeft}>. {s}</Text>)}
            </View>
          )}
        </View>

        <View style={styles.main}>
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.title}>{data.contact.split('|')[0] || 'Professional Profile'}</Text>
          {data.summary && <Text style={styles.summary}>{data.summary}</Text>}

          {data.experience.length > 0 && (
            <View>
              <Text style={styles.sectionTitleRight}>Work Experience</Text>
              {data.experience.map((exp, i) => (
                <View key={i} style={styles.timelineItem}>
                  <View style={styles.timelineDot} />
                  <Text style={styles.expTitle}>{exp.company} / {exp.title}</Text>
                  <Text style={styles.expSub}>From {exp.startDate} to {exp.endDate}</Text>
                  {exp.points.map((pt: string, idx: number) => (
                    <View key={idx} style={{ flexDirection: 'row', marginBottom: 2 }}>
                      <Text style={{ width: 10, fontSize: 9, color: '#4B5563' }}>•</Text>
                      <Text style={{ flex: 1, ...styles.expPoint }}>{pt}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};

// --- NEW TEMPLATE 3: ELEGANT GOLD (Image 3 style) ---
export const ElegantGoldTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    topHeader: { backgroundColor: colors.primary, padding: '30 40', flexDirection: 'row', alignItems: 'center' },
    photo: { width: 90, height: 90, borderRadius: 45, marginRight: 30, border: '3px solid white' },
    name: { fontSize: 26, fontWeight: 'bold', color: '#FCD34D', marginBottom: 4, letterSpacing: 2 },
    title: { fontSize: 14, color: '#FFFFFF', marginBottom: 8 },
    summary: { fontSize: 9, color: '#E2E8F0', lineHeight: 1.5, maxWidth: '80%' },
    ribbonContainer: { position: 'relative', height: 20, zIndex: 10 },
    ribbon: { position: 'absolute', top: -5, right: 0, width: '100%', height: 25, backgroundColor: '#D97706', transform: 'skewY(-1deg)' },
    columns: { flexDirection: 'row', flex: 1 },
    leftCol: { width: '35%', backgroundColor: colors.primary, padding: '30 25', color: '#FFFFFF' },
    rightCol: { width: '65%', padding: '40 30' },
    sectionTitleLeft: { fontSize: 12, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 12, border: '1px solid #D97706', padding: '6 10', borderRadius: 20, textAlign: 'center', backgroundColor: colors.primary },
    sectionTitleRight: { fontSize: 12, fontWeight: 'bold', color: '#FFFFFF', backgroundColor: '#D97706', padding: '6 20', borderRadius: 20, alignSelf: 'flex-start', marginBottom: 20 },
    textLeft: { fontSize: 9, color: '#E2E8F0', marginBottom: 8, textAlign: 'center' },
    expTitle: { fontSize: 11, fontWeight: 'bold', color: '#111827', marginBottom: 2 },
    expSub: { fontSize: 9, color: '#4B5563', marginBottom: 6 },
    expPoint: { fontSize: 9, color: '#374151', lineHeight: 1.5, marginBottom: 2 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.topHeader}>
          {data.photoBase64 && <Image src={data.photoBase64} style={styles.photo} />}
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{data.name?.toUpperCase()}</Text>
            <Text style={styles.title}>{data.contact.split('|')[0] || 'Professional'}</Text>
            {data.summary && <Text style={styles.summary}>{data.summary}</Text>}
          </View>
        </View>
        <View style={styles.ribbonContainer}>
          <View style={styles.ribbon} />
        </View>
        
        <View style={styles.columns}>
          <View style={styles.leftCol}>
            <Text style={styles.sectionTitleLeft}>CONTACT</Text>
            {data.contact.split('|').map((c, i) => <Text key={i} style={styles.textLeft}>{c.trim()}</Text>)}
            
            {data.skills.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <Text style={styles.sectionTitleLeft}>SKILLS</Text>
                {data.skills.map((s, i) => <Text key={i} style={styles.textLeft}>• {s}</Text>)}
              </View>
            )}
            
            {data.languages && data.languages.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <Text style={styles.sectionTitleLeft}>LANGUAGES</Text>
                {data.languages.map((s, i) => <Text key={i} style={styles.textLeft}>• {s}</Text>)}
              </View>
            )}

            {data.hobbies && data.hobbies.length > 0 && (
              <View style={{ marginTop: 20 }}>
                <Text style={styles.sectionTitleLeft}>HOBBIES</Text>
                {data.hobbies.map((s, i) => <Text key={i} style={styles.textLeft}>• {s}</Text>)}
              </View>
            )}
          </View>
          
          <View style={styles.rightCol}>
            {data.experience.length > 0 && (
              <View style={{ marginBottom: 30 }}>
                <Text style={styles.sectionTitleRight}>EXPERIENCE</Text>
                {data.experience.map((exp, i) => (
                  <View key={i} style={{ marginBottom: 15 }}>
                    <Text style={styles.expTitle}>{exp.title}</Text>
                    <Text style={styles.expSub}>{exp.company}, {exp.location} | {exp.startDate} - {exp.endDate}</Text>
                    {exp.points.map((pt: string, idx: number) => (
                      <View key={idx} style={{ flexDirection: 'row', marginBottom: 2 }}>
                        <Text style={{ width: 10, fontSize: 9, color: '#374151' }}>•</Text>
                        <Text style={{ flex: 1, ...styles.expPoint }}>{pt}</Text>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            )}
            
            {data.education.length > 0 && (
              <View>
                <Text style={styles.sectionTitleRight}>EDUCATION</Text>
                {data.education.map((edu, i) => (
                  <View key={i} style={{ marginBottom: 10 }}>
                    <Text style={styles.expTitle}>{edu.degree} | {edu.year}</Text>
                    <Text style={styles.expSub}>{edu.school}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};

// --- NEW TEMPLATE 4: CLEAN SPLIT (Image 4 style) ---
export const CleanSplitTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { fontFamily: 'Helvetica', backgroundColor: '#FFFFFF', padding: 40 },
    header: { marginBottom: 30, paddingBottom: 20, borderBottom: '1px solid #E5E7EB' },
    name: { fontSize: 24, fontWeight: 'bold', color: '#111827', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 1 },
    title: { fontSize: 10, color: '#6B7280', marginBottom: 15, textTransform: 'uppercase', letterSpacing: 2 },
    columns: { flexDirection: 'row' },
    leftCol: { width: '30%', paddingRight: 20 },
    rightCol: { width: '70%', paddingLeft: 20 },
    sectionTitle: { fontSize: 12, fontWeight: 'bold', color: '#111827', marginBottom: 12, letterSpacing: 1, textTransform: 'uppercase' },
    textBase: { fontSize: 9, color: '#4B5563', lineHeight: 1.6, marginBottom: 4 },
    expTitle: { fontSize: 10, fontWeight: 'bold', color: '#111827', textTransform: 'uppercase' },
    expSub: { fontSize: 9, color: '#6B7280', marginBottom: 6 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {data.photoBase64 && <Image src={data.photoBase64} style={{ width: 80, height: 80, borderRadius: 8, marginRight: 20 }} />}
            <View>
              <Text style={styles.name}>{data.name}</Text>
              <Text style={styles.title}>{data.contact.split('|')[0] || 'Professional'}</Text>
            </View>
          </View>
        </View>
        <View style={styles.columns}>
          <View style={styles.leftCol}>
            <View style={{ marginBottom: 25 }}>
              <Text style={styles.sectionTitle}>Profile</Text>
              <Text style={styles.textBase}>{data.summary}</Text>
            </View>
            <View style={{ marginBottom: 25 }}>
              <Text style={styles.sectionTitle}>Contact</Text>
              {data.contact.split('|').map((c, i) => (
                <View key={i} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                  <Text style={styles.textBase}>{c.trim()}</Text>
                </View>
              ))}
            </View>
            {data.skills.length > 0 && (
              <View style={{ marginBottom: 25 }}>
                <Text style={styles.sectionTitle}>Skills</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
                  {data.skills.map((s, i) => (
                    <Text key={i} style={{ fontSize: 8, color: '#4B5563', backgroundColor: '#F3F4F6', padding: '3 6', borderRadius: 4, marginBottom: 4 }}>{s}</Text>
                  ))}
                </View>
              </View>
            )}
            {data.languages && data.languages.length > 0 && (
              <View style={{ marginBottom: 25 }}>
                <Text style={styles.sectionTitle}>Languages</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
                  {data.languages.map((s, i) => (
                    <Text key={i} style={{ fontSize: 8, color: '#4B5563', backgroundColor: '#F3F4F6', padding: '3 6', borderRadius: 4, marginBottom: 4 }}>{s}</Text>
                  ))}
                </View>
              </View>
            )}
            {data.hobbies && data.hobbies.length > 0 && (
              <View style={{ marginBottom: 25 }}>
                <Text style={styles.sectionTitle}>Hobbies</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
                  {data.hobbies.map((s, i) => (
                    <Text key={i} style={{ fontSize: 8, color: '#4B5563', backgroundColor: '#F3F4F6', padding: '3 6', borderRadius: 4, marginBottom: 4 }}>{s}</Text>
                  ))}
                </View>
              </View>
            )}
          </View>
          <View style={styles.rightCol}>
            {data.experience.length > 0 && (
              <View style={{ marginBottom: 25 }}>
                <Text style={styles.sectionTitle}>Professional Experience</Text>
                {data.experience.map((exp, i) => (
                  <View key={i} style={{ marginBottom: 15 }}>
                    <Text style={styles.expTitle}>{exp.title} | {exp.company}</Text>
                    <Text style={styles.expSub}>{exp.startDate} - {exp.endDate} | {exp.location}</Text>
                    {exp.points.map((pt: string, idx: number) => (
                      <View key={idx} style={{ flexDirection: 'row', marginBottom: 2 }}>
                        <Text style={{ width: 10, fontSize: 9, color: '#4B5563' }}>•</Text>
                        <Text style={{ flex: 1, ...styles.textBase, marginBottom: 0 }}>{pt}</Text>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            )}
            {data.education.length > 0 && (
              <View>
                <Text style={styles.sectionTitle}>Education</Text>
                {data.education.map((edu, i) => (
                  <View key={i} style={{ marginBottom: 10 }}>
                    <Text style={styles.expTitle}>{edu.degree}</Text>
                    <Text style={styles.expSub}>{edu.school} | {edu.year}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};

// --- NEW TEMPLATE 5: LIGHT BLUE HEADER (Image 5 style) ---
export const LightBlueHeaderTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    header: { backgroundColor: colors.primary === '#FFFFFF' ? '#E0F2FE' : colors.primary, padding: '40 0', alignItems: 'center' },
    name: { fontSize: 24, fontWeight: 'bold', color: colors.primaryText, marginBottom: 4, letterSpacing: 2 },
    title: { fontSize: 11, color: colors.primaryText, opacity: 0.9, letterSpacing: 1 },
    columns: { flexDirection: 'row', flex: 1, padding: '30 40' },
    leftCol: { width: '35%', paddingRight: 20 },
    verticalLine: { width: 1, backgroundColor: '#E2E8F0' },
    rightCol: { width: '65%', paddingLeft: 20 },
    sectionTitle: { fontSize: 12, fontWeight: 'bold', color: '#1E293B', marginBottom: 15, letterSpacing: 2, textTransform: 'uppercase' },
    textBase: { fontSize: 9, color: '#475569', lineHeight: 1.6, marginBottom: 8 },
    expTitle: { fontSize: 10, fontWeight: 'bold', color: '#1E293B', marginBottom: 2 },
    expSub: { fontSize: 9, color: '#64748B', marginBottom: 6 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.name?.toUpperCase()}</Text>
          <Text style={styles.title}>{data.contact.split('|')[0] || 'Marketing Manager'}</Text>
        </View>
        <View style={styles.columns}>
          <View style={styles.leftCol}>
            <View style={{ marginBottom: 25 }}>
              <Text style={styles.sectionTitle}>Contact</Text>
              {data.contact.split('|').map((c, i) => <Text key={i} style={styles.textBase}>{c.trim()}</Text>)}
            </View>
            {data.education.length > 0 && (
              <View style={{ marginBottom: 25 }}>
                <Text style={styles.sectionTitle}>Education</Text>
                {data.education.map((edu, i) => (
                  <View key={i} style={{ marginBottom: 10 }}>
                    <Text style={{ fontSize: 9, color: '#64748B', marginBottom: 2 }}>{edu.year}</Text>
                    <Text style={{ fontSize: 9, fontWeight: 'bold', color: '#1E293B' }}>{edu.school}</Text>
                    <Text style={styles.textBase}>{edu.degree}</Text>
                  </View>
                ))}
              </View>
            )}
            {data.skills.length > 0 && (
              <View style={{ marginBottom: 25 }}>
                <Text style={styles.sectionTitle}>Skills</Text>
                {data.skills.map((s, i) => <Text key={i} style={{ fontSize: 9, color: '#475569', marginBottom: 4 }}>• {s}</Text>)}
              </View>
            )}
            {data.languages && data.languages.length > 0 && (
              <View style={{ marginBottom: 25 }}>
                <Text style={styles.sectionTitle}>Languages</Text>
                {data.languages.map((s, i) => <Text key={i} style={{ fontSize: 9, color: '#475569', marginBottom: 4 }}>• {s}</Text>)}
              </View>
            )}
            {data.hobbies && data.hobbies.length > 0 && (
              <View style={{ marginBottom: 25 }}>
                <Text style={styles.sectionTitle}>Hobbies</Text>
                {data.hobbies.map((s, i) => <Text key={i} style={{ fontSize: 9, color: '#475569', marginBottom: 4 }}>• {s}</Text>)}
              </View>
            )}
          </View>
          <View style={styles.verticalLine} />
          <View style={styles.rightCol}>
            {data.summary && (
              <View style={{ marginBottom: 30 }}>
                <Text style={styles.sectionTitle}>Profile Summary</Text>
                <Text style={styles.textBase}>{data.summary}</Text>
              </View>
            )}
            {data.experience.length > 0 && (
              <View>
                <Text style={styles.sectionTitle}>Work Experience</Text>
                {data.experience.map((exp, i) => (
                  <View key={i} style={{ marginBottom: 15 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <Text style={styles.expTitle}>{exp.company}</Text>
                      <Text style={{ fontSize: 9, color: '#64748B' }}>{exp.startDate} - {exp.endDate}</Text>
                    </View>
                    <Text style={{ fontSize: 9, color: '#64748B', marginBottom: 6 }}>{exp.title}</Text>
                    {exp.points.map((pt: string, idx: number) => (
                      <View key={idx} style={{ flexDirection: 'row', marginBottom: 2 }}>
                        <Text style={{ width: 10, fontSize: 9, color: '#475569' }}>•</Text>
                        <Text style={{ flex: 1, ...styles.textBase, marginBottom: 0 }}>{pt}</Text>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};

// --- NEW COVER LETTER TEMPLATES ---

export const ModernHeaderCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { fontFamily: 'Helvetica', backgroundColor: '#FFFFFF', paddingTop: 90 },
    header: { position: 'absolute', top: 0, left: 0, right: 0, height: 100, backgroundColor: colors.primary, flexDirection: 'row', alignItems: 'center', paddingLeft: 100 },
    dateBox: { position: 'absolute', top: 30, left: 30, width: 60, height: 60, borderRadius: 30, backgroundColor: '#FFFFFF', padding: 5, justifyContent: 'center', alignItems: 'center' },
    dateText: { fontSize: 8, fontWeight: 'bold', color: colors.primary, textAlign: 'center' },
    main: { padding: '50 60' },
    recipientSection: { marginBottom: 30 },
    recipientName: { fontSize: 16, fontWeight: 'bold', color: colors.primary, marginBottom: 4 },
    textBase: { fontSize: 10, color: '#4B5563', marginBottom: 2 },
    body: { fontSize: 11, color: '#334155', lineHeight: 1.6, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#FFFFFF' }}>COVER LETTER</Text>
        </View>
        <View style={styles.dateBox}>
          <Text style={styles.dateText}>{data.date}</Text>
        </View>
        <View style={styles.main}>
          <View style={styles.recipientSection}>
            <Text style={styles.textBase}>To:</Text>
            <Text style={styles.recipientName}>{data.recipientName}</Text>
            <Text style={styles.textBase}>{data.recipientTitle}</Text>
            <Text style={styles.textBase}>{data.companyName}</Text>
          </View>
          <Text style={styles.body}>{data.greeting}</Text>
          {data.bodyParagraphs.map((p: string, i: number) => (
            <Text key={i} style={styles.body}>{p}</Text>
          ))}
          <Text style={{ ...styles.body, marginTop: 30 }}>{data.signOff}</Text>
        </View>
      </Page>
    </Document>
  );
};

export const ClassicSidebarCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: colors.primary, padding: '40 30', color: colors.primaryText },
    main: { width: '65%', padding: '50 40' },
    date: { fontSize: 10, color: colors.primaryText, marginBottom: 20, opacity: 0.9 },
    recipientHeader: { fontSize: 14, fontWeight: 'bold', color: colors.primaryText, marginBottom: 4 },
    body: { fontSize: 11, color: '#4B5563', lineHeight: 1.6, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          <Text style={styles.date}>{data.date}</Text>
          <Text style={{ fontSize: 10, color: colors.primaryText, marginBottom: 10, opacity: 0.8 }}>TO</Text>
          <Text style={styles.recipientHeader}>{data.recipientName}</Text>
          <Text style={{ fontSize: 11, color: colors.primaryText, marginBottom: 4 }}>{data.recipientTitle}</Text>
          <Text style={{ fontSize: 11, color: colors.primaryText }}>{data.companyName}</Text>
        </View>
        <View style={styles.main}>
          <Text style={styles.body}>{data.greeting}</Text>
          {data.bodyParagraphs.map((p: string, i: number) => (
            <Text key={i} style={styles.body}>{p}</Text>
          ))}
          <Text style={{ ...styles.body, marginTop: 30 }}>{data.signOff}</Text>
        </View>
      </Page>
    </Document>
  );
};

export const ElegantGoldCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    topHeader: { backgroundColor: colors.primary, padding: '40 50' },
    title: { fontSize: 24, fontWeight: 'bold', color: '#FCD34D', letterSpacing: 2 },
    ribbonContainer: { position: 'relative', height: 20, zIndex: 10 },
    ribbon: { position: 'absolute', top: -5, right: 0, width: '100%', height: 25, backgroundColor: '#D97706', transform: 'skewY(-1deg)' },
    main: { padding: '50 60' },
    date: { fontSize: 10, color: '#6B7280', marginBottom: 30 },
    recipientName: { fontSize: 16, fontWeight: 'bold', color: colors.primary, marginBottom: 4 },
    textBase: { fontSize: 10, color: '#4B5563', marginBottom: 2 },
    body: { fontSize: 11, color: '#374151', lineHeight: 1.6, marginBottom: 15, marginTop: 20 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.topHeader}>
          <Text style={styles.title}>COVER LETTER</Text>
        </View>
        <View style={styles.ribbonContainer}>
          <View style={styles.ribbon} />
        </View>
        <View style={styles.main}>
          <Text style={styles.date}>{data.date}</Text>
          <Text style={styles.recipientName}>{data.recipientName}</Text>
          <Text style={styles.textBase}>{data.recipientTitle}</Text>
          <Text style={styles.textBase}>{data.companyName}</Text>
          
          <Text style={styles.body}>{data.greeting}</Text>
          {data.bodyParagraphs.map((p: string, i: number) => (
            <Text key={i} style={styles.body}>{p}</Text>
          ))}
          <Text style={{ ...styles.body, marginTop: 30 }}>{data.signOff}</Text>
        </View>
      </Page>
    </Document>
  );
};

export const CleanSplitCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { fontFamily: 'Helvetica', backgroundColor: '#FFFFFF', padding: '50 60' },
    header: { borderBottom: '1px solid #E5E7EB', paddingBottom: 20, marginBottom: 40 },
    date: { fontSize: 10, color: '#6B7280', marginBottom: 20 },
    recipientName: { fontSize: 14, fontWeight: 'bold', color: '#111827', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
    textBase: { fontSize: 10, color: '#4B5563', marginBottom: 4 },
    body: { fontSize: 10, color: '#4B5563', lineHeight: 1.8, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.date}>{data.date}</Text>
          <Text style={styles.recipientName}>{data.recipientName}</Text>
          <Text style={styles.textBase}>{data.recipientTitle}</Text>
          <Text style={styles.textBase}>{data.companyName}</Text>
        </View>
        <Text style={styles.body}>{data.greeting}</Text>
        {data.bodyParagraphs.map((p: string, i: number) => (
          <Text key={i} style={styles.body}>{p}</Text>
        ))}
        <Text style={{ ...styles.body, marginTop: 30 }}>{data.signOff}</Text>
      </Page>
    </Document>
  );
};

export const LightBlueHeaderCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    header: { backgroundColor: colors.primary === '#FFFFFF' ? '#E0F2FE' : colors.primary, padding: '40 0', alignItems: 'center' },
    title: { fontSize: 20, fontWeight: 'bold', color: colors.primaryText, letterSpacing: 2 },
    main: { padding: '50 60' },
    date: { fontSize: 10, color: '#64748B', marginBottom: 30 },
    recipientName: { fontSize: 14, fontWeight: 'bold', color: '#1E293B', marginBottom: 4 },
    textBase: { fontSize: 10, color: '#475569', marginBottom: 4 },
    body: { fontSize: 10, color: '#475569', lineHeight: 1.6, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>COVER LETTER</Text>
        </View>
        <View style={styles.main}>
          <Text style={styles.date}>{data.date}</Text>
          <Text style={styles.recipientName}>{data.recipientName}</Text>
          <Text style={styles.textBase}>{data.recipientTitle}</Text>
          <Text style={styles.textBase}>{data.companyName}</Text>
          
          <Text style={{ ...styles.body, marginTop: 20 }}>{data.greeting}</Text>
          {data.bodyParagraphs.map((p: string, i: number) => (
            <Text key={i} style={styles.body}>{p}</Text>
          ))}
          <Text style={{ ...styles.body, marginTop: 30 }}>{data.signOff}</Text>
        </View>
      </Page>
    </Document>
  );
};

// --- NEW TEMPLATE 6: DARK TIMELINE (Image 1 style) ---
export const DarkTimelineTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#1A1A1A', color: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: '#262626', padding: '40 25' },
    main: { width: '65%', padding: '40 30', backgroundColor: '#1A1A1A' },
    photoContainer: { alignItems: 'center', marginBottom: 30 },
    photo: { width: 120, height: 120, borderRadius: 60, border: '4px solid #FFFFFF' },
    name: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4, textTransform: 'capitalize' },
    title: { fontSize: 13, color: '#D4D4D4', marginBottom: 25, letterSpacing: 1 },
    sectionTitleSidebar: { fontSize: 13, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 15, textTransform: 'capitalize' },
    sectionTitleMain: { fontSize: 15, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 15, borderBottom: '1px solid #404040', paddingBottom: 5 },
    textBase: { fontSize: 10, color: '#D4D4D4', marginBottom: 8, lineHeight: 1.5 },
    contactRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
    contactIcon: { width: 14, height: 14, borderRadius: 7, backgroundColor: '#F59E0B', marginRight: 8 },
    skillItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
    skillDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#FFFFFF', marginRight: 8 },
    expBlock: { marginBottom: 18 },
    expTitle: { fontSize: 12, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 2 },
    expSub: { fontSize: 10, color: '#F59E0B', marginBottom: 6 },
    expPoint: { fontSize: 10, color: '#A3A3A3', lineHeight: 1.5, marginBottom: 3 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          {data.photoBase64 && (
            <View style={styles.photoContainer}>
              <Image src={data.photoBase64} style={styles.photo} />
            </View>
          )}
          <View style={{ marginBottom: 30 }}>
            <Text style={styles.sectionTitleSidebar}>Key Skills</Text>
            {data.skills.map((s, i) => (
              <View key={i} style={styles.skillItem}>
                <View style={styles.skillDot} />
                <Text style={styles.textBase}>{s}</Text>
              </View>
            ))}
          </View>
          {data.languages && data.languages.length > 0 && (
            <View style={{ marginBottom: 30 }}>
              <Text style={styles.sectionTitleSidebar}>Languages</Text>
              {data.languages.map((s, i) => (
                <View key={i} style={styles.skillItem}>
                  <View style={styles.skillDot} />
                  <Text style={styles.textBase}>{s}</Text>
                </View>
              ))}
            </View>
          )}
          {data.hobbies && data.hobbies.length > 0 && (
            <View style={{ marginBottom: 30 }}>
              <Text style={styles.sectionTitleSidebar}>Hobbies</Text>
              {data.hobbies.map((s, i) => (
                <View key={i} style={styles.skillItem}>
                  <View style={styles.skillDot} />
                  <Text style={styles.textBase}>{s}</Text>
                </View>
              ))}
            </View>
          )}
          {data.education.length > 0 && (
            <View style={{ marginBottom: 30 }}>
              <Text style={styles.sectionTitleSidebar}>Education</Text>
              {data.education.map((edu, i) => (
                <View key={i} style={{ marginBottom: 12 }}>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 2 }}>{edu.degree}</Text>
                  <Text style={{ fontSize: 9, color: '#A3A3A3', marginBottom: 2 }}>{edu.school}</Text>
                  <Text style={{ fontSize: 9, color: '#F59E0B' }}>{edu.year}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
        <View style={styles.main}>
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.title}>{data.contact.split('|')[0] || 'Professional'}</Text>
          
          {data.summary && (
            <View style={{ marginBottom: 25 }}>
              <Text style={styles.sectionTitleMain}>Profile</Text>
              <Text style={styles.textBase}>{data.summary}</Text>
            </View>
          )}

          <View style={{ marginBottom: 25 }}>
            {data.contact.split('|').map((c, i) => (
              <View key={i} style={styles.contactRow}>
                <View style={styles.contactIcon} />
                <Text style={styles.textBase}>{c.trim()}</Text>
              </View>
            ))}
          </View>

          {data.experience.length > 0 && (
            <View>
              <Text style={styles.sectionTitleMain}>Professional Experience</Text>
              {data.experience.map((exp, i) => (
                <View key={i} style={styles.expBlock}>
                  <Text style={styles.expTitle}>{exp.title}</Text>
                  <Text style={styles.expSub}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
                  {exp.points.map((pt: string, idx: number) => (
                    <Text key={idx} style={styles.expPoint}>{pt}</Text>
                  ))}
                </View>
              ))}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};

export const DarkTimelineCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { fontFamily: 'Helvetica', backgroundColor: '#1A1A1A', color: '#FFFFFF', padding: '50 60' },
    header: { borderBottom: '1px solid #404040', paddingBottom: 25, marginBottom: 35 },
    date: { fontSize: 10, color: '#F59E0B', marginBottom: 20 },
    recipientName: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
    textBase: { fontSize: 10, color: '#A3A3A3', marginBottom: 4 },
    body: { fontSize: 10, color: '#D4D4D4', lineHeight: 1.8, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.date}>{data.date}</Text>
          <Text style={styles.recipientName}>{data.recipientName}</Text>
          <Text style={styles.textBase}>{data.recipientTitle}</Text>
          <Text style={styles.textBase}>{data.companyName}</Text>
        </View>
        <Text style={styles.body}>{data.greeting}</Text>
        {data.bodyParagraphs.map((p: string, i: number) => (
          <Text key={i} style={styles.body}>{p}</Text>
        ))}
        <Text style={{ ...styles.body, marginTop: 30 }}>{data.signOff}</Text>
      </Page>
    </Document>
  );
};

// --- NEW TEMPLATE 7: ELEGANT BOXED (Image 2 style) ---
export const ElegantBoxedTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    leftSidebar: { width: '30%', backgroundColor: '#F3F4F6', padding: '40 20' },
    main: { width: '70%' },
    headerBox: { border: '2px solid #111827', padding: '30 20', margin: '30 30 10 30', alignItems: 'center' },
    name: { fontSize: 26, fontWeight: 'bold', color: '#111827', marginBottom: 8, fontFamily: 'Times-Roman' },
    title: { fontSize: 13, color: '#111827' },
    sectionBox: { margin: '0 30 20 30' },
    sectionTitle: { fontSize: 14, fontWeight: 'bold', color: '#111827', borderBottom: '2px solid #111827', paddingBottom: 4, marginBottom: 12 },
    sidebarTitle: { fontSize: 14, fontWeight: 'bold', color: '#111827', borderBottom: '1px solid #111827', paddingBottom: 4, marginBottom: 15 },
    textBase: { fontSize: 9, color: '#4B5563', marginBottom: 8, lineHeight: 1.5 },
    expHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
    expTitle: { fontSize: 11, fontWeight: 'bold', color: '#111827' },
    expDate: { fontSize: 9, color: '#4B5563' },
    expCompany: { fontSize: 10, color: '#111827', marginBottom: 6 },
    expPoint: { fontSize: 9, color: '#4B5563', lineHeight: 1.5, marginBottom: 2 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.leftSidebar}>
          {data.photoBase64 && <Image src={data.photoBase64} style={{ width: 100, height: 100, borderRadius: 50, alignSelf: 'center', marginBottom: 30 }} />}
          
          <View style={{ marginBottom: 30 }}>
            <Text style={styles.sidebarTitle}>Contact</Text>
            {data.contact.split('|').map((c, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 6 }}>
                <Text style={styles.textBase}>{c.trim()}</Text>
              </View>
            ))}
          </View>
          
          {data.skills.length > 0 && (
            <View>
              <Text style={styles.sidebarTitle}>Skills</Text>
              {data.skills.map((s, i) => <Text key={i} style={styles.textBase}>• {s}</Text>)}
            </View>
          )}

          {data.languages && data.languages.length > 0 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sidebarTitle}>Languages</Text>
              {data.languages.map((s, i) => <Text key={i} style={styles.textBase}>• {s}</Text>)}
            </View>
          )}

          {data.hobbies && data.hobbies.length > 0 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sidebarTitle}>Hobbies</Text>
              {data.hobbies.map((s, i) => <Text key={i} style={styles.textBase}>• {s}</Text>)}
            </View>
          )}
        </View>
        <View style={styles.main}>
          <View style={styles.headerBox}>
            <Text style={styles.name}>{data.name}</Text>
            <Text style={styles.title}>{data.contact.split('|')[0] || 'Professional'}</Text>
          </View>
          
          {data.summary && (
            <View style={styles.sectionBox}>
              <Text style={styles.sectionTitle}>Summary</Text>
              <Text style={styles.textBase}>{data.summary}</Text>
            </View>
          )}
          
          {data.education.length > 0 && (
            <View style={styles.sectionBox}>
              <Text style={styles.sectionTitle}>Education</Text>
              {data.education.map((edu, i) => (
                <View key={i} style={{ flexDirection: 'row', marginBottom: 10 }}>
                  <View style={{ width: '60%' }}>
                    <Text style={styles.expTitle}>{edu.degree}</Text>
                    <Text style={styles.expCompany}>{edu.school}</Text>
                  </View>
                  <View style={{ width: '40%', alignItems: 'flex-end' }}>
                    <Text style={styles.expDate}>{edu.year}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {data.experience.length > 0 && (
            <View style={styles.sectionBox}>
              <Text style={styles.sectionTitle}>Experience</Text>
              {data.experience.map((exp, i) => (
                <View key={i} style={{ marginBottom: 15 }}>
                  <View style={styles.expHeader}>
                    <Text style={styles.expTitle}>{exp.title}</Text>
                    <Text style={styles.expDate}>{exp.startDate} - {exp.endDate}</Text>
                  </View>
                  <Text style={styles.expCompany}>{exp.company}</Text>
                  {exp.points.map((pt: string, idx: number) => (
                    <Text key={idx} style={styles.expPoint}>{pt}</Text>
                  ))}
                </View>
              ))}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};

export const ElegantBoxedCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { fontFamily: 'Helvetica', backgroundColor: '#FFFFFF', padding: 40 },
    headerBox: { border: '2px solid #111827', padding: '30 20', marginBottom: 40, alignItems: 'center' },
    title: { fontSize: 20, fontWeight: 'bold', color: '#111827', fontFamily: 'Times-Roman' },
    date: { fontSize: 10, color: '#4B5563', marginBottom: 20 },
    recipientName: { fontSize: 12, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
    textBase: { fontSize: 10, color: '#4B5563', marginBottom: 4 },
    body: { fontSize: 10, color: '#4B5563', lineHeight: 1.6, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.headerBox}>
          <Text style={styles.title}>COVER LETTER</Text>
        </View>
        <View style={{ padding: '0 20' }}>
          <Text style={styles.date}>{data.date}</Text>
          <Text style={styles.recipientName}>{data.recipientName}</Text>
          <Text style={styles.textBase}>{data.recipientTitle}</Text>
          <Text style={styles.textBase}>{data.companyName}</Text>
          
          <Text style={{ ...styles.body, marginTop: 20 }}>{data.greeting}</Text>
          {data.bodyParagraphs.map((p: string, i: number) => (
            <Text key={i} style={styles.body}>{p}</Text>
          ))}
          <Text style={{ ...styles.body, marginTop: 30 }}>{data.signOff}</Text>
        </View>
      </Page>
    </Document>
  );
};

// --- NEW TEMPLATE 8: NAVY BORDER (Image 3 style) ---
export const NavyBorderTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: '#1E3A8A', color: '#FFFFFF', padding: '40 25' },
    main: { width: '65%', padding: '40 30' },
    nameBox: { padding: '20 0', borderTop: '2px solid #111827', borderBottom: '2px solid #111827', marginBottom: 30 },
    name: { fontSize: 28, fontWeight: 'bold', color: '#111827', letterSpacing: 1 },
    title: { fontSize: 12, color: '#4B5563', marginTop: 8, letterSpacing: 2 },
    sidebarTitle: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 15, borderBottom: '1px solid #60A5FA', paddingBottom: 4 },
    mainTitle: { fontSize: 14, fontWeight: 'bold', color: '#111827', marginBottom: 15, borderBottom: '1px solid #111827', paddingBottom: 4 },
    textBaseWhite: { fontSize: 10, color: '#DBEAFE', marginBottom: 8, lineHeight: 1.5 },
    textBaseDark: { fontSize: 10, color: '#4B5563', marginBottom: 8, lineHeight: 1.5 },
    expItem: { marginBottom: 15, paddingLeft: 10, borderLeft: '2px solid #1E3A8A' },
    expHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
    expTitle: { fontSize: 11, fontWeight: 'bold', color: '#111827' },
    expDate: { fontSize: 9, color: '#6B7280' },
    expCompany: { fontSize: 10, color: '#1E3A8A', marginBottom: 6 },
    expPoint: { fontSize: 9, color: '#4B5563', lineHeight: 1.5, marginBottom: 3 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          {data.photoBase64 && <Image src={data.photoBase64} style={{ width: 110, height: 110, borderRadius: 55, alignSelf: 'center', marginBottom: 30, border: '3px solid white' }} />}
          
          <View style={{ marginBottom: 30 }}>
            <Text style={styles.sidebarTitle}>CONTACT</Text>
            {data.contact.split('|').map((c, i) => (
              <Text key={i} style={styles.textBaseWhite}>{c.trim()}</Text>
            ))}
          </View>
          
          {data.education.length > 0 && (
            <View style={{ marginBottom: 30 }}>
              <Text style={styles.sidebarTitle}>EDUCATION</Text>
              {data.education.map((edu, i) => (
                <View key={i} style={{ marginBottom: 10 }}>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#FFFFFF' }}>{edu.year}</Text>
                  <Text style={{ fontSize: 11, color: '#FFFFFF', marginTop: 4 }}>{edu.degree}</Text>
                  <Text style={styles.textBaseWhite}>{edu.school}</Text>
                </View>
              ))}
            </View>
          )}

          {data.skills.length > 0 && (
            <View>
              <Text style={styles.sidebarTitle}>SKILLS</Text>
              {data.skills.map((s, i) => <Text key={i} style={styles.textBaseWhite}>• {s}</Text>)}
            </View>
          )}

          {data.languages && data.languages.length > 0 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sidebarTitle}>LANGUAGES</Text>
              {data.languages.map((s, i) => <Text key={i} style={styles.textBaseWhite}>• {s}</Text>)}
            </View>
          )}

          {data.hobbies && data.hobbies.length > 0 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sidebarTitle}>HOBBIES</Text>
              {data.hobbies.map((s, i) => <Text key={i} style={styles.textBaseWhite}>• {s}</Text>)}
            </View>
          )}
        </View>
        <View style={styles.main}>
          <View style={styles.nameBox}>
            <Text style={styles.name}>{data.name?.toUpperCase()}</Text>
            <Text style={styles.title}>{data.contact.split('|')[0] || 'Professional'}</Text>
          </View>
          
          {data.summary && (
            <View style={{ marginBottom: 30 }}>
              <Text style={styles.mainTitle}>PROFILE</Text>
              <Text style={styles.textBaseDark}>{data.summary}</Text>
            </View>
          )}

          {data.experience.length > 0 && (
            <View>
              <Text style={styles.mainTitle}>WORK EXPERIENCE</Text>
              {data.experience.map((exp, i) => (
                <View key={i} style={styles.expItem}>
                  <View style={styles.expHeader}>
                    <Text style={styles.expTitle}>{exp.company}</Text>
                    <Text style={styles.expDate}>{exp.startDate} - {exp.endDate}</Text>
                  </View>
                  <Text style={styles.expCompany}>{exp.title}</Text>
                  {exp.points.map((pt: string, idx: number) => (
                    <Text key={idx} style={styles.expPoint}>• {pt}</Text>
                  ))}
                </View>
              ))}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};

export const NavyBorderCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: '#1E3A8A', color: '#FFFFFF', padding: '40 25' },
    main: { width: '65%', padding: '50 40' },
    titleBox: { padding: '20 0', borderTop: '2px solid #111827', borderBottom: '2px solid #111827', marginBottom: 40 },
    title: { fontSize: 24, fontWeight: 'bold', color: '#111827', letterSpacing: 1 },
    date: { fontSize: 10, color: '#DBEAFE', marginBottom: 30 },
    recipientName: { fontSize: 12, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
    textBaseWhite: { fontSize: 10, color: '#DBEAFE', marginBottom: 4 },
    body: { fontSize: 10, color: '#4B5563', lineHeight: 1.6, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          <Text style={styles.date}>{data.date}</Text>
          <Text style={{ fontSize: 10, color: '#DBEAFE', marginBottom: 10, opacity: 0.8 }}>TO:</Text>
          <Text style={styles.recipientName}>{data.recipientName}</Text>
          <Text style={styles.textBaseWhite}>{data.recipientTitle}</Text>
          <Text style={styles.textBaseWhite}>{data.companyName}</Text>
        </View>
        <View style={styles.main}>
          <View style={styles.titleBox}>
            <Text style={styles.title}>COVER LETTER</Text>
          </View>
          <Text style={styles.body}>{data.greeting}</Text>
          {data.bodyParagraphs.map((p: string, i: number) => (
            <Text key={i} style={styles.body}>{p}</Text>
          ))}
          <Text style={{ ...styles.body, marginTop: 30 }}>{data.signOff}</Text>
        </View>
      </Page>
    </Document>
  );
};

// --- NEW TEMPLATE 9: TEAL BANNER (Image 4 style) ---
export const TealBannerTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: '#E5E7EB', padding: '40 25' },
    main: { width: '65%', padding: '40 30' },
    banner: { backgroundColor: '#4F7980', padding: '15 30', position: 'absolute', top: 50, left: 0, right: 0, zIndex: 10 },
    name: { fontSize: 26, fontWeight: 'bold', color: '#FFFFFF', letterSpacing: 1 },
    titleMain: { fontSize: 11, color: '#FFFFFF', marginTop: 4, letterSpacing: 2 },
    sectionTitleSidebar: { fontSize: 14, fontWeight: 'bold', color: '#4F7980', marginBottom: 15, marginTop: 20 },
    sectionTitleMain: { fontSize: 14, fontWeight: 'bold', color: '#4F7980', marginBottom: 15 },
    textBaseSidebar: { fontSize: 10, color: '#4B5563', marginBottom: 8, lineHeight: 1.5 },
    textBaseMain: { fontSize: 10, color: '#4B5563', marginBottom: 8, lineHeight: 1.5 },
    expItem: { marginBottom: 15 },
    expHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
    expTitle: { fontSize: 11, fontWeight: 'bold', color: '#111827' },
    expDate: { fontSize: 9, color: '#6B7280' },
    expCompany: { fontSize: 10, color: '#4F7980', marginBottom: 6 },
    expPoint: { fontSize: 9, color: '#4B5563', lineHeight: 1.5, marginBottom: 3 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          {data.photoBase64 && <Image src={data.photoBase64} style={{ width: 110, height: 110, borderRadius: 55, alignSelf: 'center', marginBottom: 80 }} />}
          
          <View style={{ marginTop: data.photoBase64 ? 0 : 100 }}>
            <Text style={styles.sectionTitleSidebar}>CONTACT</Text>
            {data.contact.split('|').map((c, i) => (
              <Text key={i} style={styles.textBaseSidebar}>{c.trim()}</Text>
            ))}
          </View>
          
          {data.education.length > 0 && (
            <View>
              <Text style={styles.sectionTitleSidebar}>EDUCATION</Text>
              {data.education.map((edu, i) => (
                <View key={i} style={{ marginBottom: 10 }}>
                  <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#111827' }}>{edu.year}</Text>
                  <Text style={{ fontSize: 11, color: '#4B5563', marginTop: 4 }}>{edu.degree}</Text>
                  <Text style={styles.textBaseSidebar}>{edu.school}</Text>
                </View>
              ))}
            </View>
          )}

          {data.skills.length > 0 && (
            <View>
              <Text style={styles.sectionTitleSidebar}>SKILLS</Text>
              {data.skills.map((s, i) => <Text key={i} style={styles.textBaseSidebar}>• {s}</Text>)}
            </View>
          )}

          {data.languages && data.languages.length > 0 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sectionTitleSidebar}>LANGUAGES</Text>
              {data.languages.map((s, i) => <Text key={i} style={styles.textBaseSidebar}>• {s}</Text>)}
            </View>
          )}

          {data.hobbies && data.hobbies.length > 0 && (
            <View style={{ marginTop: 20 }}>
              <Text style={styles.sectionTitleSidebar}>HOBBIES</Text>
              {data.hobbies.map((s, i) => <Text key={i} style={styles.textBaseSidebar}>• {s}</Text>)}
            </View>
          )}
        </View>
        <View style={styles.main}>
          <View style={{ height: 120 }}></View> 
          
          {data.summary && (
            <View style={{ marginBottom: 30 }}>
              <Text style={styles.sectionTitleMain}>PROFILE</Text>
              <Text style={styles.textBaseMain}>{data.summary}</Text>
            </View>
          )}

          {data.experience.length > 0 && (
            <View>
              <Text style={styles.sectionTitleMain}>WORK EXPERIENCE</Text>
              {data.experience.map((exp, i) => (
                <View key={i} style={styles.expItem}>
                  <View style={styles.expHeader}>
                    <Text style={styles.expTitle}>{exp.company}</Text>
                    <Text style={styles.expDate}>{exp.startDate} - {exp.endDate}</Text>
                  </View>
                  <Text style={styles.expCompany}>{exp.title}</Text>
                  {exp.points.map((pt: string, idx: number) => (
                    <Text key={idx} style={styles.expPoint}>• {pt}</Text>
                  ))}
                </View>
              ))}
            </View>
          )}
        </View>
        <View style={styles.banner}>
          <Text style={styles.name}>{data.name?.toUpperCase()}</Text>
          <Text style={styles.titleMain}>{data.contact.split('|')[0] || 'Professional'}</Text>
        </View>
      </Page>
    </Document>
  );
};

export const TealBannerCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: '#E5E7EB', padding: '40 25' },
    main: { width: '65%', padding: '40 40' },
    banner: { backgroundColor: '#4F7980', padding: '20 30', position: 'absolute', top: 50, left: 0, right: 0, zIndex: 10 },
    title: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', letterSpacing: 1 },
    date: { fontSize: 10, color: '#4B5563', marginBottom: 20 },
    recipientName: { fontSize: 12, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
    textBaseSidebar: { fontSize: 10, color: '#4B5563', marginBottom: 4 },
    body: { fontSize: 10, color: '#4B5563', lineHeight: 1.6, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          <View style={{ height: 100 }}></View>
          <Text style={styles.date}>{data.date}</Text>
          <Text style={{ fontSize: 10, color: '#6B7280', marginBottom: 10 }}>TO:</Text>
          <Text style={styles.recipientName}>{data.recipientName}</Text>
          <Text style={styles.textBaseSidebar}>{data.recipientTitle}</Text>
          <Text style={styles.textBaseSidebar}>{data.companyName}</Text>
        </View>
        <View style={styles.main}>
          <View style={{ height: 120 }}></View>
          <Text style={styles.body}>{data.greeting}</Text>
          {data.bodyParagraphs.map((p: string, i: number) => (
            <Text key={i} style={styles.body}>{p}</Text>
          ))}
          <Text style={{ ...styles.body, marginTop: 30 }}>{data.signOff}</Text>
        </View>
        <View style={styles.banner}>
          <Text style={styles.title}>COVER LETTER</Text>
        </View>
      </Page>
    </Document>
  );
};

// --- NEW TEMPLATE 10: BLOCKY SIDEBAR (Image 5 style) ---
export const BlockySidebarTemplate = ({ data, colors }: { data: ResumeData, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: '#F3F4F6', color: '#111827' },
    main: { width: '65%', padding: '40 30' },
    photoBox: { backgroundColor: '#111827', padding: 30, alignItems: 'center' },
    photo: { width: 120, height: 120, borderRadius: 60, border: '4px solid #FFFFFF' },
    nameBox: { padding: '0 0 30 0' },
    name: { fontSize: 32, fontWeight: 'bold', color: '#111827', marginBottom: 8 },
    title: { fontSize: 14, color: '#4B5563', textTransform: 'uppercase', letterSpacing: 1 },
    sectionBlock: { backgroundColor: '#111827', padding: '10 20', marginBottom: 15 },
    sectionTitleSidebar: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF', letterSpacing: 1 },
    sidebarContent: { padding: '0 20 20 20' },
    sectionTitleMain: { fontSize: 16, fontWeight: 'bold', color: '#111827', marginBottom: 15, borderBottom: '2px solid #E5E7EB', paddingBottom: 6 },
    textBaseSidebar: { fontSize: 10, color: '#4B5563', marginBottom: 8, lineHeight: 1.5 },
    textBaseMain: { fontSize: 10, color: '#4B5563', marginBottom: 8, lineHeight: 1.5 },
    expItem: { marginBottom: 20 },
    expHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
    expTitle: { fontSize: 12, fontWeight: 'bold', color: '#111827' },
    expDate: { fontSize: 10, color: '#6B7280', fontWeight: 'bold' },
    expCompany: { fontSize: 11, color: '#4B5563', marginBottom: 6 },
    expPoint: { fontSize: 10, color: '#4B5563', lineHeight: 1.5, marginBottom: 3 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          {data.photoBase64 ? (
            <View style={styles.photoBox}>
              <Image src={data.photoBase64} style={styles.photo} />
            </View>
          ) : (
            <View style={{ height: 40 }}></View>
          )}
          
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitleSidebar}>Contact</Text>
          </View>
          <View style={styles.sidebarContent}>
            {data.contact.split('|').map((c, i) => (
              <Text key={i} style={styles.textBaseSidebar}>{c.trim()}</Text>
            ))}
          </View>

          {data.education.length > 0 && (
            <View>
              <View style={styles.sectionBlock}>
                <Text style={styles.sectionTitleSidebar}>Education</Text>
              </View>
              <View style={styles.sidebarContent}>
                {data.education.map((edu, i) => (
                  <View key={i} style={{ marginBottom: 10 }}>
                    <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#111827' }}>{edu.degree}</Text>
                    <Text style={{ fontSize: 11, color: '#4B5563', marginTop: 4 }}>{edu.school}</Text>
                    <Text style={styles.textBaseSidebar}>{edu.year}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {data.skills.length > 0 && (
            <View>
              <View style={styles.sectionBlock}>
                <Text style={styles.sectionTitleSidebar}>Skills</Text>
              </View>
              <View style={styles.sidebarContent}>
                {data.skills.map((s, i) => <Text key={i} style={styles.textBaseSidebar}>• {s}</Text>)}
              </View>
            </View>
          )}

          {data.languages && data.languages.length > 0 && (
            <View>
              <View style={styles.sectionBlock}>
                <Text style={styles.sectionTitleSidebar}>Languages</Text>
              </View>
              <View style={styles.sidebarContent}>
                {data.languages.map((s, i) => <Text key={i} style={styles.textBaseSidebar}>• {s}</Text>)}
              </View>
            </View>
          )}

          {data.hobbies && data.hobbies.length > 0 && (
            <View>
              <View style={styles.sectionBlock}>
                <Text style={styles.sectionTitleSidebar}>Hobbies</Text>
              </View>
              <View style={styles.sidebarContent}>
                {data.hobbies.map((s, i) => <Text key={i} style={styles.textBaseSidebar}>• {s}</Text>)}
              </View>
            </View>
          )}
        </View>
        <View style={styles.main}>
          <View style={styles.nameBox}>
            <Text style={styles.name}>{data.name}</Text>
            <Text style={styles.title}>{data.contact.split('|')[0] || 'Professional'}</Text>
          </View>
          
          {data.summary && (
            <View style={{ marginBottom: 30 }}>
              <Text style={styles.sectionTitleMain}>Profile</Text>
              <Text style={styles.textBaseMain}>{data.summary}</Text>
            </View>
          )}

          {data.experience.length > 0 && (
            <View>
              <Text style={styles.sectionTitleMain}>Professional Experience</Text>
              {data.experience.map((exp, i) => (
                <View key={i} style={styles.expItem}>
                  <View style={styles.expHeader}>
                    <Text style={styles.expTitle}>{exp.title}</Text>
                    <Text style={styles.expDate}>{exp.startDate} - {exp.endDate}</Text>
                  </View>
                  <Text style={styles.expCompany}>{exp.company}</Text>
                  {exp.points.map((pt: string, idx: number) => (
                    <Text key={idx} style={styles.expPoint}>• {pt}</Text>
                  ))}
                </View>
              ))}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};

export const BlockySidebarCoverLetter = ({ data, colors }: { data: any, colors: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#FFFFFF' },
    sidebar: { width: '35%', backgroundColor: '#F3F4F6', color: '#111827' },
    main: { width: '65%', padding: '50 40' },
    sectionBlock: { backgroundColor: '#111827', padding: '10 20', marginBottom: 15, marginTop: 40 },
    sectionTitleSidebar: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF', letterSpacing: 1 },
    sidebarContent: { padding: '0 20 20 20' },
    titleMain: { fontSize: 24, fontWeight: 'bold', color: '#111827', marginBottom: 30, letterSpacing: 1 },
    date: { fontSize: 10, color: '#4B5563', marginBottom: 20 },
    recipientName: { fontSize: 12, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
    textBaseSidebar: { fontSize: 10, color: '#4B5563', marginBottom: 4 },
    body: { fontSize: 10, color: '#4B5563', lineHeight: 1.6, marginBottom: 15 },
  });
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebar}>
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitleSidebar}>To:</Text>
          </View>
          <View style={styles.sidebarContent}>
            <Text style={styles.recipientName}>{data.recipientName}</Text>
            <Text style={styles.textBaseSidebar}>{data.recipientTitle}</Text>
            <Text style={styles.textBaseSidebar}>{data.companyName}</Text>
            <Text style={{ ...styles.textBaseSidebar, marginTop: 10 }}>{data.date}</Text>
          </View>
        </View>
        <View style={styles.main}>
          <Text style={styles.titleMain}>COVER LETTER</Text>
          <Text style={styles.body}>{data.greeting}</Text>
          {data.bodyParagraphs.map((p: string, i: number) => (
            <Text key={i} style={styles.body}>{p}</Text>
          ))}
          <Text style={{ ...styles.body, marginTop: 30 }}>{data.signOff}</Text>
        </View>
      </Page>
    </Document>
  );
};
