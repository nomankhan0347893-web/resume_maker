import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image, Font } from '@react-pdf/renderer';
import { ResumeData, CoverLetterData, ColorPalette } from '@/lib/types';

// ==========================================
// 12. KhakiSplit
// ==========================================

const ksStyles = StyleSheet.create({
  page: {
    flexDirection: 'row',
    fontFamily: 'Helvetica',
    fontSize: 10,
    lineHeight: 1.5,
  },
  leftColumn: {
    width: '30%',
    padding: 25,
    backgroundColor: '#F0E6D2', // khaki/beige
  },
  rightColumn: {
    width: '70%',
    padding: 30,
    backgroundColor: '#FDFBF7', // light cream
  },
  photo: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 20,
    alignSelf: 'center',
    border: '3px solid #FFF',
  },
  name: {
    fontSize: 28,
    fontFamily: 'Helvetica-Bold',
    letterSpacing: 1,
    marginBottom: 5,
  },
  title: {
    fontSize: 14,
    fontFamily: 'Helvetica-Oblique',
    marginBottom: 30,
    color: '#666',
  },
  sectionTitleLeft: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 10,
    marginTop: 20,
    textTransform: 'uppercase',
    letterSpacing: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#D1C7B1',
    paddingBottom: 4,
  },
  sectionTitleRight: {
    fontSize: 14,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 15,
    marginTop: 20,
    textTransform: 'uppercase',
    letterSpacing: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#E0DCD3',
    paddingBottom: 4,
  },
  itemText: {
    marginBottom: 8,
  },
  boldText: {
    fontFamily: 'Helvetica-Bold',
  },
  experienceItem: {
    marginBottom: 15,
  },
  expHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  skillText: {
    marginBottom: 4,
  },
  awardItem: {
    marginBottom: 8,
  }
});

export const KhakiSplitResume = ({ data, color }: { data: ResumeData; color?: ColorPalette }) => {
  const primaryColor = color?.primary || '#333333';
  const leftBg = '#F0E6D2';
  const rightBg = '#FDFBF7';
  
  return (
    <Document>
      <Page size="A4" style={ksStyles.page}>
        <View style={[ksStyles.leftColumn, { backgroundColor: leftBg }]}>
          {data.photoBase64 && (
            <Image src={data.photoBase64} style={ksStyles.photo} />
          )}
          
          <Text style={[ksStyles.sectionTitleLeft, { color: primaryColor }]}>Contact</Text>
          <Text style={ksStyles.itemText}>{data.contact}</Text>
          
          
          
          
          {data.skills && data.skills.length > 0 && (
            <View>
              <Text style={[ksStyles.sectionTitleLeft, { color: primaryColor }]}>Skills</Text>
              {data.skills.map((skill, i) => (
                <Text key={i} style={ksStyles.skillText}>• {skill}</Text>
              ))}
            </View>
          )}

          {data.languages && data.languages.length > 0 && (
            <View>
              <Text style={[ksStyles.sectionTitleLeft, { color: primaryColor }]}>LANGUAGES</Text>
              {data.languages.map((language, i) => (
                <Text key={i} style={ksStyles.skillText}>• {language}</Text>
              ))}
            </View>
          )}

          {data.hobbies && data.hobbies.length > 0 && (
            <View>
              <Text style={[ksStyles.sectionTitleLeft, { color: primaryColor }]}>HOBBIES</Text>
              {data.hobbies.map((hobby, i) => (
                <Text key={i} style={ksStyles.skillText}>• {hobby}</Text>
              ))}
            </View>
          )}

          {false && (
            <View>
              <Text style={[ksStyles.sectionTitleLeft, { color: primaryColor }]}>Awards</Text>
              {([] as any[]).map((award, i) => (
                <View key={i} style={ksStyles.awardItem}>
                  <Text style={ksStyles.boldText}>{award.title}</Text>
                  <Text style={{ fontSize: 9 }}>{award.date} | {award.issuer}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={[ksStyles.rightColumn, { backgroundColor: rightBg, color: primaryColor }]}>
          <Text style={ksStyles.name}>
            {data.name || "John Doe"}
          </Text>
          <Text style={ksStyles.title}>{""}</Text>
          
          {data.summary && (
            <View>
              <Text style={ksStyles.sectionTitleRight}>Profile</Text>
              <Text style={[ksStyles.itemText, { lineHeight: 1.6 }]}>{data.summary}</Text>
            </View>
          )}

          {data.education && data.education.length > 0 && (
            <View>
              <Text style={ksStyles.sectionTitleRight}>Education</Text>
              {data.education.map((edu, i) => (
                <View key={i} style={ksStyles.experienceItem}>
                  <View style={ksStyles.expHeader}>
                    <Text style={ksStyles.boldText}>{edu.degree}</Text>
                    <Text style={{ color: '#666' }}>{edu.year}</Text>
                  </View>
                  <Text style={{ fontFamily: 'Helvetica-Oblique', color: '#555' }}>{edu.school}</Text>
                </View>
              ))}
            </View>
          )}

          {data.experience && data.experience.length > 0 && (
            <View>
              <Text style={ksStyles.sectionTitleRight}>Experience</Text>
              {data.experience.map((exp, i) => (
                <View key={i} style={ksStyles.experienceItem}>
                  <View style={ksStyles.expHeader}>
                    <Text style={ksStyles.boldText}>{exp.title}</Text>
                    <Text style={{ color: '#666' }}>{exp.startDate} - {exp.endDate}</Text>
                  </View>
                  <Text style={{ fontFamily: 'Helvetica-Oblique', color: '#555', marginBottom: 4 }}>
                    {exp.company}
                  </Text>
                  <Text>{exp.points && exp.points.join("\n")}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
};

export const KhakiSplitCoverLetter = ({ data, color }: { data: CoverLetterData; color?: ColorPalette }) => {
  const primaryColor = color?.primary || '#333333';
  const leftBg = '#F0E6D2';
  const rightBg = '#FDFBF7';

  return (
    <Document>
      <Page size="A4" style={ksStyles.page}>
        <View style={[ksStyles.leftColumn, { backgroundColor: leftBg }]}>
           <Text style={[ksStyles.sectionTitleLeft, { color: primaryColor }]}>Contact</Text>
           <Text style={ksStyles.itemText}>{data.contact}</Text>
           
           
           
        </View>
        <View style={[ksStyles.rightColumn, { backgroundColor: rightBg, color: primaryColor }]}>
          <Text style={ksStyles.name}>
            {data.name || "John Doe"}
          </Text>
          <Text style={ksStyles.title}>{""}</Text>
          
          <View style={{ marginTop: 20 }}>
            <Text style={{ marginBottom: 15 }}>Date: {data.date}</Text>
            
            <View style={{ marginBottom: 25 }}>
              <Text style={ksStyles.boldText}>To:</Text>
              <Text>{data.recipientName}</Text>
              <Text>{data.recipientTitle}</Text>
              <Text>{data.companyName}</Text>
            </View>
            
            <Text style={{ marginBottom: 15 }}>Dear {data.recipientName},</Text>
            <Text style={{ marginBottom: 15, textAlign: 'justify', lineHeight: 1.6 }}>{data.bodyParagraphs && data.bodyParagraphs.join("\n\n")}</Text>
            <Text style={{ marginBottom: 30 }}>Sincerely,</Text>
            <Text style={ksStyles.boldText}>{data.name || "John Doe"}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};
