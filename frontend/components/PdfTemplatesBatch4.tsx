import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image, Font } from '@react-pdf/renderer';
import { ResumeData, CoverLetterData, ColorPalette } from '@/lib/types';

// ==========================================
// 6. BlueRibbon
// ==========================================

export const BlueRibbonResume = ({ data, color }: { data: ResumeData; color: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { backgroundColor: '#f4f4f5', fontFamily: 'Helvetica', display: 'flex', flexDirection: 'column' },
    ribbonContainer: { position: 'relative', width: '100%', height: 120 },
    ribbonMain: { backgroundColor: color.primary, height: 100, width: '100%', justifyContent: 'center', paddingLeft: 40 },
    ribbonAccent: { backgroundColor: color.secondary, height: 20, width: '80%', alignSelf: 'flex-end' },
    headerName: { fontSize: 32, color: '#ffffff', fontWeight: 'bold' },
    headerTitle: { fontSize: 16, color: '#e0e0e0', marginTop: 5 },
    main: { flexDirection: 'row', flex: 1, padding: 30 },
    leftCol: { width: '35%', paddingRight: 20 },
    rightCol: { width: '65%', paddingLeft: 10 },
    sectionTitle: { fontSize: 16, color: color.primary, borderBottomWidth: 2, borderBottomColor: color.primary, marginBottom: 10, paddingBottom: 4, fontWeight: 'bold', textTransform: 'uppercase' },
    text: { fontSize: 10, marginBottom: 5, color: '#3f3f46', lineHeight: 1.4 },
    boldText: { fontSize: 11, fontWeight: 'bold', color: '#18181b' },
    itemBlock: { marginBottom: 15 },
    dateText: { fontSize: 9, color: '#71717a', marginBottom: 3 },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.ribbonContainer}>
          <View style={styles.ribbonMain}>
            <Text style={styles.headerName}>{data.name || "John Doe"}</Text>
            <Text style={styles.headerTitle}>{data.jobTitle}</Text>
          </View>
          <View style={styles.ribbonAccent}></View>
        </View>

        <View style={styles.main}>
          <View style={styles.leftCol}>
            <Text style={styles.sectionTitle}>Contact</Text>
            <Text style={styles.text}>{data.contact}</Text>
            
            <Text style={styles.text}>{data.address}</Text>

            <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Education</Text>
            {data.education.map((edu, idx) => (
              <View key={idx} style={styles.itemBlock}>
                <Text style={styles.boldText}>{edu.degree}</Text>
                <Text style={styles.text}>{edu.school}</Text>
                <Text style={styles.dateText}>{edu.graduationDate}</Text>
              </View>
            ))}

            <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Skills</Text>
            {data.skills.map((skill, idx) => (
              <Text key={idx} style={styles.text}>• {skill}</Text>
            ))}

            {data.languages && data.languages.length > 0 && (
              <>
                <Text style={[styles.sectionTitle, { marginTop: 20 }]}>LANGUAGES</Text>
                {data.languages.map((lang, idx) => (
                  <Text key={idx} style={styles.text}>• {lang}</Text>
                ))}
              </>
            )}

            {data.hobbies && data.hobbies.length > 0 && (
              <>
                <Text style={[styles.sectionTitle, { marginTop: 20 }]}>HOBBIES</Text>
                {data.hobbies.map((hobby, idx) => (
                  <Text key={idx} style={styles.text}>• {hobby}</Text>
                ))}
              </>
            )}
          </View>

          <View style={styles.rightCol}>
            {data.summary && (
              <View style={{ marginBottom: 20 }}>
                <Text style={styles.sectionTitle}>Profile</Text>
                <Text style={styles.text}>{data.summary}</Text>
              </View>
            )}

            <Text style={styles.sectionTitle}>Experience</Text>
            {data.experience.map((exp, idx) => (
              <View key={idx} style={styles.itemBlock}>
                <Text style={styles.boldText}>{exp.jobTitle}</Text>
                <Text style={styles.dateText}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
                <Text style={styles.text}>{exp.points && exp.points.join("\n")}</Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
};

export const BlueRibbonCoverLetter = ({ data, color }: { data: CoverLetterData; color: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { backgroundColor: '#f4f4f5', fontFamily: 'Helvetica', display: 'flex', flexDirection: 'column' },
    ribbonContainer: { position: 'relative', width: '100%', height: 120 },
    ribbonMain: { backgroundColor: color.primary, height: 100, width: '100%', justifyContent: 'center', paddingLeft: 40 },
    ribbonAccent: { backgroundColor: color.secondary, height: 20, width: '80%', alignSelf: 'flex-end' },
    headerName: { fontSize: 32, color: '#ffffff', fontWeight: 'bold' },
    content: { padding: 40, flex: 1 },
    text: { fontSize: 11, marginBottom: 15, color: '#3f3f46', lineHeight: 1.6 },
    bold: { fontWeight: 'bold' },
    recipientBlock: { marginBottom: 30 },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.ribbonContainer}>
          <View style={styles.ribbonMain}>
            <Text style={styles.headerName}>{data.name || "John Doe"}</Text>
          </View>
          <View style={styles.ribbonAccent}></View>
        </View>
        <View style={styles.content}>
          <View style={styles.recipientBlock}>
            <Text style={styles.text}>{data.date}</Text>
            <Text style={[styles.text, styles.bold]}>{data.recipientName}</Text>
            <Text style={styles.text}>{data.recipientCompany}</Text>
            <Text style={styles.text}>{data.recipientAddress}</Text>
          </View>
          <Text style={styles.text}>{data.greeting},</Text>
          <Text style={styles.text}>{data.bodyParagraphs && data.bodyParagraphs.join("\n\n")}</Text>
          <Text style={[styles.text, { marginTop: 30 }]}>{data.closing},</Text>
          <Text style={[styles.text, styles.bold]}>{data.name || "John Doe"}</Text>
        </View>
      </Page>
    </Document>
  );
};

// ==========================================
// 7. CoralDashes
// ==========================================

export const CoralDashesResume = ({ data, color }: { data: ResumeData; color: ColorPalette }) => {
  const styles = StyleSheet.create({
    page: { backgroundColor: '#ffffff', fontFamily: 'Helvetica', padding: 0 },
    topBorder: { height: 15, backgroundColor: color.primary },
    bottomBorder: { height: 15, backgroundColor: color.primary, position: 'absolute', bottom: 0, left: 0, right: 0 },
    header: { padding: 40, paddingBottom: 20, alignItems: 'center' },
    name: { fontSize: 28, color: '#111827', fontWeight: 'bold', letterSpacing: 2 },
    title: { fontSize: 14, color: color.primary, marginTop: 5, textTransform: 'uppercase' },
    contactRow: { flexDirection: 'row', gap: 15, marginTop: 15 },
    contactText: { fontSize: 9, color: '#6b7280' },
    main: { flexDirection: 'row', paddingHorizontal: 40, paddingTop: 10, paddingBottom: 40 },
    leftCol: { width: '40%', paddingRight: 20 },
    rightCol: { width: '60%', paddingLeft: 20, borderLeftWidth: 1, borderLeftColor: '#e5e7eb', borderLeftStyle: 'dashed' },
    sectionTitle: { fontSize: 12, color: color.primary, textTransform: 'uppercase', fontWeight: 'bold', marginBottom: 15 },
    dashedLine: { borderBottomWidth: 1, borderBottomColor: '#e5e7eb', borderBottomStyle: 'dashed', marginBottom: 15 },
    itemBlock: { marginBottom: 15 },
    boldText: { fontSize: 11, fontWeight: 'bold', color: '#1f2937' },
    subText: { fontSize: 9, color: color.secondary, marginBottom: 4 },
    text: { fontSize: 10, color: '#4b5563', lineHeight: 1.5 },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.topBorder} />
        <View style={styles.header}>
          <Text style={styles.name}>{data.name || "John Doe"}</Text>
          <Text style={styles.title}>{data.jobTitle}</Text>
          <View style={styles.contactRow}>
            <Text style={styles.contactText}>{data.contact}</Text>
            
            <Text style={styles.contactText}>{data.address}</Text>
          </View>
        </View>

        <View style={styles.main}>
          <View style={styles.leftCol}>
            <Text style={styles.sectionTitle}>Education</Text>
            {data.education.map((edu, idx) => (
              <View key={idx} style={styles.itemBlock}>
                <Text style={styles.boldText}>{edu.degree}</Text>
                <Text style={styles.subText}>{edu.school} | {edu.graduationDate}</Text>
              </View>
            ))}
            
            <View style={styles.dashedLine} />

            <Text style={styles.sectionTitle}>Skills</Text>
            {data.skills.map((skill, idx) => (
              <Text key={idx} style={styles.text}>• {skill}</Text>
            ))}

            {data.languages && data.languages.length > 0 && (
              <>
                <View style={styles.dashedLine} />
                <Text style={styles.sectionTitle}>LANGUAGES</Text>
                {data.languages.map((lang, idx) => (
                  <Text key={idx} style={styles.text}>• {lang}</Text>
                ))}
              </>
            )}

            {data.hobbies && data.hobbies.length > 0 && (
              <>
                <View style={styles.dashedLine} />
                <Text style={styles.sectionTitle}>HOBBIES</Text>
                {data.hobbies.map((hobby, idx) => (
                  <Text key={idx} style={styles.text}>• {hobby}</Text>
                ))}
              </>
            )}
          </View>

          <View style={styles.rightCol}>
            {data.summary && (
              <View style={{ marginBottom: 20 }}>
                <Text style={styles.sectionTitle}>Profile</Text>
                <Text style={styles.text}>{data.summary}</Text>
                <View style={[styles.dashedLine, { marginTop: 15 }]} />
              </View>
            )}

            <Text style={styles.sectionTitle}>Experience</Text>
            {data.experience.map((exp, idx) => (
              <View key={idx} style={styles.itemBlock}>
                <Text style={styles.boldText}>{exp.jobTitle}</Text>
                <Text style={styles.subText}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
                <Text style={styles.text}>{exp.points && exp.points.join("\n")}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.bottomBorder} />
      </Page>
    </Document>
  );
};

export const CoralDashesCoverLetter = ({ data, color }: { data: CoverLetterData; color?: ColorPalette }) => {
  const primary = color?.primary || '#F43F5E';
  const styles = StyleSheet.create({
    page: { backgroundColor: '#ffffff', fontFamily: 'Helvetica', padding: 0 },
    topBorder: { height: 15, backgroundColor: primary },
    bottomBorder: { height: 15, backgroundColor: primary, position: 'absolute', bottom: 0, left: 0, right: 0 },
    header: { padding: 40, paddingBottom: 20, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#e5e7eb', borderBottomStyle: 'dashed' },
    name: { fontSize: 28, color: '#111827', fontWeight: 'bold', letterSpacing: 2 },
    contactRow: { flexDirection: 'row', gap: 15, marginTop: 15 },
    contactText: { fontSize: 9, color: '#6b7280' },
    content: { padding: 40, paddingTop: 20 },
    text: { fontSize: 11, color: '#4b5563', lineHeight: 1.6, marginBottom: 15 },
    bold: { fontWeight: 'bold', color: '#1f2937' },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.topBorder} />
        <View style={styles.header}>
          <Text style={styles.name}>{data.name || "John Doe"}</Text>
          <View style={styles.contactRow}>
            <Text style={styles.contactText}>{data.contact}</Text>
            
          </View>
        </View>

        <View style={styles.content}>
          <Text style={[styles.text, { marginBottom: 30 }]}>{data.date}</Text>
          
          <View style={{ marginBottom: 30 }}>
            <Text style={[styles.text, styles.bold, { marginBottom: 2 }]}>{data.recipientName}</Text>
            <Text style={[styles.text, { marginBottom: 2 }]}>{data.recipientCompany}</Text>
            <Text style={[styles.text, { marginBottom: 2 }]}>{data.recipientAddress}</Text>
          </View>

          <Text style={styles.text}>{data.greeting},</Text>
          <Text style={styles.text}>{data.bodyParagraphs && data.bodyParagraphs.join("\n\n")}</Text>
          
          <Text style={[styles.text, { marginTop: 20, marginBottom: 5 }]}>{data.closing},</Text>
          <Text style={[styles.text, styles.bold]}>{data.name || "John Doe"}</Text>
        </View>
        <View style={styles.bottomBorder} />
      </Page>
    </Document>
  );
};

// ==========================================
// 8. SlateGeometric
// ==========================================

export const SlateGeometricResume = ({ data, color }: { data: ResumeData; color?: ColorPalette }) => {
  const primary = color?.primary || '#475569';
  const secondary = color?.secondary || '#64748b';
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#f8fafc' },
    leftCol: { width: '30%', backgroundColor: primary, padding: 25, color: '#ffffff' },
    rightCol: { width: '70%', padding: 30 },
    name: { fontSize: 24, fontWeight: 'bold', color: primary, marginBottom: 5 },
    title: { fontSize: 13, color: secondary, marginBottom: 30 },
    photoCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.2)', marginBottom: 20, alignSelf: 'center' },
    sectionHeaderWhite: { backgroundColor: '#ffffff', padding: 8, paddingLeft: 12, marginBottom: 15, borderLeftWidth: 4, borderLeftColor: primary },
    sectionHeaderWhiteText: { fontSize: 12, fontWeight: 'bold', color: primary, textTransform: 'uppercase' },
    leftSectionTitle: { fontSize: 12, fontWeight: 'bold', color: '#ffffff', textTransform: 'uppercase', marginBottom: 15, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.3)', paddingBottom: 5 },
    textLeft: { fontSize: 9, color: 'rgba(255,255,255,0.9)', marginBottom: 8, lineHeight: 1.4 },
    textRight: { fontSize: 10, color: '#334155', marginBottom: 5, lineHeight: 1.5 },
    boldRight: { fontSize: 11, fontWeight: 'bold', color: '#0f172a' },
    dateRight: { fontSize: 9, color: '#64748b', marginBottom: 5 },
    itemBlock: { marginBottom: 15 },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.leftCol}>
          {data.photoBase64 && <Image src={data.photoBase64} style={styles.photoCircle} />}
          
          <Text style={styles.leftSectionTitle}>Contact</Text>
          <Text style={styles.textLeft}>{data.contact}</Text>
          
          <Text style={styles.textLeft}>{data.address}</Text>

          <Text style={[styles.leftSectionTitle, { marginTop: 20 }]}>Expertise</Text>
          {data.skills.map((skill, idx) => (
            <Text key={idx} style={styles.textLeft}>• {skill}</Text>
          ))}

          {data.languages && data.languages.length > 0 && (
            <>
              <Text style={[styles.leftSectionTitle, { marginTop: 20 }]}>LANGUAGES</Text>
              {data.languages.map((lang, idx) => (
                <Text key={idx} style={styles.textLeft}>• {lang}</Text>
              ))}
            </>
          )}

          {data.hobbies && data.hobbies.length > 0 && (
            <>
              <Text style={[styles.leftSectionTitle, { marginTop: 20 }]}>HOBBIES</Text>
              {data.hobbies.map((hobby, idx) => (
                <Text key={idx} style={styles.textLeft}>• {hobby}</Text>
              ))}
            </>
          )}
        </View>
        <View style={styles.rightCol}>
          <Text style={styles.name}>{data.name || "John Doe"}</Text>
          <Text style={styles.title}>{data.jobTitle}</Text>

          {data.summary && (
            <View style={{ marginBottom: 20 }}>
              <View style={styles.sectionHeaderWhite}>
                <Text style={styles.sectionHeaderWhiteText}>Profile</Text>
              </View>
              <Text style={styles.textRight}>{data.summary}</Text>
            </View>
          )}

          <View style={styles.sectionHeaderWhite}>
            <Text style={styles.sectionHeaderWhiteText}>Experience</Text>
          </View>
          {data.experience.map((exp, idx) => (
            <View key={idx} style={styles.itemBlock}>
              <Text style={styles.boldRight}>{exp.jobTitle}</Text>
              <Text style={styles.dateRight}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
              <Text style={styles.textRight}>{exp.points && exp.points.join("\n")}</Text>
            </View>
          ))}

          <View style={styles.sectionHeaderWhite}>
            <Text style={styles.sectionHeaderWhiteText}>Education</Text>
          </View>
          {data.education.map((edu, idx) => (
            <View key={idx} style={styles.itemBlock}>
              <Text style={styles.boldRight}>{edu.degree}</Text>
              <Text style={styles.dateRight}>{edu.school} | {edu.graduationDate}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export const SlateGeometricCoverLetter = ({ data, color }: { data: CoverLetterData; color?: ColorPalette }) => {
  const primary = color?.primary || '#475569';
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#f8fafc' },
    leftCol: { width: '30%', backgroundColor: primary, padding: 25, color: '#ffffff' },
    rightCol: { width: '70%', padding: 40 },
    name: { fontSize: 24, fontWeight: 'bold', color: primary, marginBottom: 5 },
    leftSectionTitle: { fontSize: 12, fontWeight: 'bold', color: '#ffffff', textTransform: 'uppercase', marginBottom: 15, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.3)', paddingBottom: 5 },
    textLeft: { fontSize: 9, color: 'rgba(255,255,255,0.9)', marginBottom: 8, lineHeight: 1.4 },
    textRight: { fontSize: 11, color: '#334155', marginBottom: 15, lineHeight: 1.6 },
    boldRight: { fontWeight: 'bold', color: '#0f172a' },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.leftCol}>
          <Text style={styles.leftSectionTitle}>Contact Info</Text>
          <Text style={styles.textLeft}>{data.contact}</Text>
          
          <Text style={styles.textLeft}>{data.address}</Text>
        </View>
        <View style={styles.rightCol}>
          <Text style={styles.name}>{data.name || "John Doe"}</Text>
          <View style={{ height: 2, width: 40, backgroundColor: color?.secondary || '#94a3b8', marginBottom: 30 }} />

          <Text style={styles.textRight}>{data.date}</Text>
          
          <View style={{ marginBottom: 30 }}>
            <Text style={[styles.textRight, styles.boldRight, { marginBottom: 2 }]}>{data.recipientName}</Text>
            <Text style={[styles.textRight, { marginBottom: 2 }]}>{data.recipientCompany}</Text>
            <Text style={[styles.textRight, { marginBottom: 2 }]}>{data.recipientAddress}</Text>
          </View>

          <Text style={styles.textRight}>{data.greeting},</Text>
          <Text style={styles.textRight}>{data.bodyParagraphs && data.bodyParagraphs.join("\n\n")}</Text>
          <Text style={[styles.textRight, { marginTop: 20, marginBottom: 5 }]}>{data.closing},</Text>
          <Text style={[styles.textRight, styles.boldRight]}>{data.name || "John Doe"}</Text>
        </View>
      </Page>
    </Document>
  );
};

// ==========================================
// 9. TealRounded
// ==========================================

export const TealRoundedResume = ({ data, color }: { data: ResumeData; color?: ColorPalette }) => {
  const primary = color?.primary || '#0F766E';
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#ffffff' },
    leftCol: { width: '60%', padding: 30 },
    rightCol: { width: '40%', backgroundColor: primary, padding: 25 },
    name: { fontSize: 30, fontWeight: 'bold', color: primary, marginBottom: 5 },
    title: { fontSize: 14, color: '#475569', marginBottom: 25 },
    sectionHeaderLeft: { fontSize: 14, fontWeight: 'bold', color: primary, textTransform: 'uppercase', marginBottom: 10 },
    sectionHeaderRightBox: { backgroundColor: '#ffffff', borderRadius: 15, paddingVertical: 6, paddingHorizontal: 15, marginBottom: 15, alignSelf: 'flex-start' },
    sectionHeaderRightText: { fontSize: 12, fontWeight: 'bold', color: primary, textTransform: 'uppercase' },
    textLeft: { fontSize: 10, color: '#334155', marginBottom: 5, lineHeight: 1.5 },
    boldLeft: { fontSize: 11, fontWeight: 'bold', color: '#0f172a' },
    dateLeft: { fontSize: 9, color: '#64748b', marginBottom: 5 },
    textRight: { fontSize: 10, color: 'rgba(255,255,255,0.9)', marginBottom: 8, lineHeight: 1.4 },
    boldRight: { fontSize: 11, fontWeight: 'bold', color: '#ffffff' },
    itemBlock: { marginBottom: 15 },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.leftCol}>
          <Text style={styles.name}>{data.name || "John Doe"}</Text>
          <Text style={styles.title}>{data.jobTitle}</Text>

          {data.summary && (
            <View style={{ marginBottom: 25 }}>
              <Text style={styles.sectionHeaderLeft}>Profile</Text>
              <Text style={styles.textLeft}>{data.summary}</Text>
            </View>
          )}

          <Text style={styles.sectionHeaderLeft}>Experience</Text>
          {data.experience.map((exp, idx) => (
            <View key={idx} style={styles.itemBlock}>
              <Text style={styles.boldLeft}>{exp.jobTitle}</Text>
              <Text style={styles.dateLeft}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
              <Text style={styles.textLeft}>{exp.points && exp.points.join("\n")}</Text>
            </View>
          ))}
        </View>

        <View style={styles.rightCol}>
          <View style={styles.sectionHeaderRightBox}>
            <Text style={styles.sectionHeaderRightText}>Contact</Text>
          </View>
          <Text style={styles.textRight}>{data.contact}</Text>
          
          <Text style={styles.textRight}>{data.address}</Text>

          <View style={[styles.sectionHeaderRightBox, { marginTop: 20 }]}>
            <Text style={styles.sectionHeaderRightText}>Education</Text>
          </View>
          {data.education.map((edu, idx) => (
            <View key={idx} style={{ marginBottom: 10 }}>
              <Text style={styles.boldRight}>{edu.degree}</Text>
              <Text style={styles.textRight}>{edu.school} | {edu.graduationDate}</Text>
            </View>
          ))}

          <View style={[styles.sectionHeaderRightBox, { marginTop: 20 }]}>
            <Text style={styles.sectionHeaderRightText}>Skills</Text>
          </View>
          {data.skills.map((skill, idx) => (
            <Text key={idx} style={styles.textRight}>• {skill}</Text>
          ))}

          {data.languages && data.languages.length > 0 && (
            <>
              <View style={[styles.sectionHeaderRightBox, { marginTop: 20 }]}>
                <Text style={styles.sectionHeaderRightText}>LANGUAGES</Text>
              </View>
              {data.languages.map((lang, idx) => (
                <Text key={idx} style={styles.textRight}>• {lang}</Text>
              ))}
            </>
          )}

          {data.hobbies && data.hobbies.length > 0 && (
            <>
              <View style={[styles.sectionHeaderRightBox, { marginTop: 20 }]}>
                <Text style={styles.sectionHeaderRightText}>HOBBIES</Text>
              </View>
              {data.hobbies.map((hobby, idx) => (
                <Text key={idx} style={styles.textRight}>• {hobby}</Text>
              ))}
            </>
          )}
        </View>
      </Page>
    </Document>
  );
};

export const TealRoundedCoverLetter = ({ data, color }: { data: CoverLetterData; color?: ColorPalette }) => {
  const primary = color?.primary || '#0F766E';
  const styles = StyleSheet.create({
    page: { flexDirection: 'row', fontFamily: 'Helvetica', backgroundColor: '#ffffff' },
    leftCol: { width: '60%', padding: 40 },
    rightCol: { width: '40%', backgroundColor: primary, padding: 30 },
    name: { fontSize: 30, fontWeight: 'bold', color: primary, marginBottom: 5 },
    sectionHeaderRightBox: { backgroundColor: '#ffffff', borderRadius: 15, paddingVertical: 6, paddingHorizontal: 15, marginBottom: 15, alignSelf: 'flex-start' },
    sectionHeaderRightText: { fontSize: 12, fontWeight: 'bold', color: primary, textTransform: 'uppercase' },
    textRight: { fontSize: 10, color: 'rgba(255,255,255,0.9)', marginBottom: 8, lineHeight: 1.4 },
    textLeft: { fontSize: 11, color: '#334155', marginBottom: 15, lineHeight: 1.6 },
    boldLeft: { fontWeight: 'bold', color: '#0f172a' },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.leftCol}>
          <Text style={styles.name}>{data.name || "John Doe"}</Text>
          <View style={{ height: 2, width: 30, backgroundColor: primary, marginBottom: 30 }} />

          <Text style={styles.textLeft}>{data.date}</Text>
          
          <View style={{ marginBottom: 30 }}>
            <Text style={[styles.textLeft, styles.boldLeft, { marginBottom: 2 }]}>{data.recipientName}</Text>
            <Text style={[styles.textLeft, { marginBottom: 2 }]}>{data.recipientCompany}</Text>
            <Text style={[styles.textLeft, { marginBottom: 2 }]}>{data.recipientAddress}</Text>
          </View>

          <Text style={styles.textLeft}>{data.greeting},</Text>
          <Text style={styles.textLeft}>{data.bodyParagraphs && data.bodyParagraphs.join("\n\n")}</Text>
          <Text style={[styles.textLeft, { marginTop: 20, marginBottom: 5 }]}>{data.closing},</Text>
          <Text style={[styles.textLeft, styles.boldLeft]}>{data.name || "John Doe"}</Text>
        </View>
        <View style={styles.rightCol}>
          <View style={styles.sectionHeaderRightBox}>
            <Text style={styles.sectionHeaderRightText}>Contact Details</Text>
          </View>
          <Text style={styles.textRight}>{data.contact}</Text>
          
          <Text style={styles.textRight}>{data.address}</Text>
        </View>
      </Page>
    </Document>
  );
};

// ==========================================
// 10. DarkActor
// ==========================================

export const DarkActorResume = ({ data, color }: { data: ResumeData; color?: ColorPalette }) => {
  const primary = color?.primary || '#10B981';
  const styles = StyleSheet.create({
    page: { flexDirection: 'column', fontFamily: 'Helvetica', backgroundColor: '#ffffff' },
    header: { backgroundColor: '#111827', padding: 35, alignItems: 'center' },
    name: { fontSize: 32, fontWeight: 'bold', color: '#ffffff', letterSpacing: 2 },
    title: { fontSize: 14, color: primary, marginTop: 8, textTransform: 'uppercase', letterSpacing: 1 },
    main: { flexDirection: 'row', flex: 1 },
    leftCol: { width: '35%', backgroundColor: '#f3f4f6', padding: 25 },
    rightCol: { width: '65%', padding: 30 },
    sectionTitleLeft: { fontSize: 13, fontWeight: 'bold', color: '#111827', textTransform: 'uppercase', borderBottomWidth: 2, borderBottomColor: '#111827', paddingBottom: 4, marginBottom: 15 },
    sectionTitleRight: { fontSize: 15, fontWeight: 'bold', color: '#111827', textTransform: 'uppercase', borderBottomWidth: 2, borderBottomColor: primary, paddingBottom: 4, marginBottom: 15 },
    textLeft: { fontSize: 10, color: '#4b5563', marginBottom: 6, lineHeight: 1.4 },
    boldLeft: { fontSize: 10, fontWeight: 'bold', color: '#111827' },
    textRight: { fontSize: 10, color: '#374151', marginBottom: 5, lineHeight: 1.5 },
    boldRight: { fontSize: 12, fontWeight: 'bold', color: '#111827' },
    dateRight: { fontSize: 9, color: primary, marginBottom: 5, fontWeight: 'bold' },
    itemBlock: { marginBottom: 15 },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.name || "John Doe"}</Text>
          <Text style={styles.title}>{data.jobTitle}</Text>
        </View>
        <View style={styles.main}>
          <View style={styles.leftCol}>
            <Text style={styles.sectionTitleLeft}>Contact</Text>
            <Text style={styles.textLeft}>{data.contact}</Text>
            
            <Text style={styles.textLeft}>{data.address}</Text>

            <Text style={[styles.sectionTitleLeft, { marginTop: 20 }]}>Education</Text>
            {data.education.map((edu, idx) => (
              <View key={idx} style={{ marginBottom: 10 }}>
                <Text style={styles.boldLeft}>{edu.degree}</Text>
                <Text style={styles.textLeft}>{edu.school}</Text>
                <Text style={styles.textLeft}>{edu.graduationDate}</Text>
              </View>
            ))}

            <Text style={[styles.sectionTitleLeft, { marginTop: 20 }]}>Skills</Text>
            {data.skills.map((skill, idx) => (
              <Text key={idx} style={styles.textLeft}>• {skill}</Text>
            ))}

            {data.languages && data.languages.length > 0 && (
              <>
                <Text style={[styles.sectionTitleLeft, { marginTop: 20 }]}>LANGUAGES</Text>
                {data.languages.map((lang, idx) => (
                  <Text key={idx} style={styles.textLeft}>• {lang}</Text>
                ))}
              </>
            )}

            {data.hobbies && data.hobbies.length > 0 && (
              <>
                <Text style={[styles.sectionTitleLeft, { marginTop: 20 }]}>HOBBIES</Text>
                {data.hobbies.map((hobby, idx) => (
                  <Text key={idx} style={styles.textLeft}>• {hobby}</Text>
                ))}
              </>
            )}
          </View>
          <View style={styles.rightCol}>
            {data.summary && (
              <View style={{ marginBottom: 20 }}>
                <Text style={styles.sectionTitleRight}>Profile</Text>
                <Text style={styles.textRight}>{data.summary}</Text>
              </View>
            )}

            <Text style={styles.sectionTitleRight}>Experience</Text>
            {data.experience.map((exp, idx) => (
              <View key={idx} style={styles.itemBlock}>
                <Text style={styles.boldRight}>{exp.jobTitle}</Text>
                <Text style={styles.dateRight}>{exp.company} | {exp.startDate} - {exp.endDate}</Text>
                <Text style={styles.textRight}>{exp.points && exp.points.join("\n")}</Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
};

export const DarkActorCoverLetter = ({ data, color }: { data: CoverLetterData; color?: ColorPalette }) => {
  const primary = color?.primary || '#10B981';
  const styles = StyleSheet.create({
    page: { flexDirection: 'column', fontFamily: 'Helvetica', backgroundColor: '#ffffff' },
    header: { backgroundColor: '#111827', padding: 35, alignItems: 'center' },
    name: { fontSize: 32, fontWeight: 'bold', color: '#ffffff', letterSpacing: 2 },
    main: { flexDirection: 'row', flex: 1 },
    leftCol: { width: '35%', backgroundColor: '#f3f4f6', padding: 25 },
    rightCol: { width: '65%', padding: 40 },
    sectionTitleLeft: { fontSize: 13, fontWeight: 'bold', color: '#111827', textTransform: 'uppercase', borderBottomWidth: 2, borderBottomColor: '#111827', paddingBottom: 4, marginBottom: 15 },
    textLeft: { fontSize: 10, color: '#4b5563', marginBottom: 6, lineHeight: 1.4 },
    textRight: { fontSize: 11, color: '#374151', marginBottom: 15, lineHeight: 1.6 },
    boldRight: { fontWeight: 'bold', color: '#111827' },
  });

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{data.name || "John Doe"}</Text>
        </View>
        <View style={styles.main}>
          <View style={styles.leftCol}>
            <Text style={styles.sectionTitleLeft}>Contact</Text>
            <Text style={styles.textLeft}>{data.contact}</Text>
            
            <Text style={styles.textLeft}>{data.address}</Text>
          </View>
          <View style={styles.rightCol}>
            <Text style={styles.textRight}>{data.date}</Text>
            
            <View style={{ marginBottom: 30 }}>
              <Text style={[styles.textRight, styles.boldRight, { marginBottom: 2 }]}>{data.recipientName}</Text>
              <Text style={[styles.textRight, { marginBottom: 2 }]}>{data.recipientCompany}</Text>
              <Text style={[styles.textRight, { marginBottom: 2 }]}>{data.recipientAddress}</Text>
            </View>

            <Text style={styles.textRight}>{data.greeting},</Text>
            <Text style={styles.textRight}>{data.bodyParagraphs && data.bodyParagraphs.join("\n\n")}</Text>
            <Text style={[styles.textRight, { marginTop: 20, marginBottom: 5 }]}>{data.closing},</Text>
            <Text style={[styles.textRight, styles.boldRight]}>{data.name || "John Doe"}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};
