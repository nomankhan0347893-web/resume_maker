// @ts-nocheck
import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';
import { ResumeData, CoverLetterData, ColorPalette } from '@/lib/types';

// ==========================================
// 13. AtsOptimized (ATS Friendly)
// ==========================================

const atsStyles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 11,
    lineHeight: 1.5,
    padding: 40,
    backgroundColor: '#FFFFFF',
    color: '#000000',
  },
  header: {
    marginBottom: 15,
    textAlign: 'center',
  },
  name: {
    fontSize: 24,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 5,
  },
  contact: {
    fontSize: 11,
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'Helvetica-Bold',
    marginTop: 15,
    marginBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#000000',
    paddingBottom: 2,
    textTransform: 'uppercase',
  },
  itemGroup: {
    marginBottom: 10,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontFamily: 'Helvetica-Bold',
  },
  itemSubHeader: {
    fontFamily: 'Helvetica-Oblique',
    marginBottom: 2,
  },
  text: {
    fontSize: 11,
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  bulletIcon: {
    width: 10,
    fontSize: 11,
  },
  bulletText: {
    flex: 1,
  },
  skills: {
    fontSize: 11,
  }
});

export const AtsOptimizedResume = ({ data, color }: { data: ResumeData; color?: ColorPalette }) => {
  return (
    <Document>
      <Page size="A4" style={atsStyles.page}>
        <View style={atsStyles.header}>
          <Text style={atsStyles.name}>{data.name}</Text>
          <Text style={atsStyles.contact}>{data.contact}</Text>
          {data.jobTitle && <Text style={atsStyles.text}>{data.jobTitle}</Text>}
        </View>

        {data.summary && (
          <View>
            <Text style={atsStyles.sectionTitle}>Summary</Text>
            <Text style={atsStyles.text}>{data.summary}</Text>
          </View>
        )}

        {data.experience && data.experience.length > 0 && (
          <View>
            <Text style={atsStyles.sectionTitle}>Experience</Text>
            {data.experience.map((exp, i) => (
              <View key={i} style={atsStyles.itemGroup}>
                <View style={atsStyles.itemHeader}>
                  <Text>{exp.title}</Text>
                  <Text>{exp.startDate} - {exp.endDate}</Text>
                </View>
                <Text style={atsStyles.itemSubHeader}>{exp.company}</Text>
                {exp.points && exp.points.map((point, j) => (
                  <View key={j} style={atsStyles.bulletPoint}>
                    <Text style={atsStyles.bulletIcon}>•</Text>
                    <Text style={atsStyles.bulletText}>{point}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}

        {data.education && data.education.length > 0 && (
          <View>
            <Text style={atsStyles.sectionTitle}>Education</Text>
            {data.education.map((edu, i) => (
              <View key={i} style={atsStyles.itemGroup}>
                <View style={atsStyles.itemHeader}>
                  <Text>{edu.degree}</Text>
                  <Text>{edu.year}</Text>
                </View>
                <Text style={atsStyles.itemSubHeader}>{edu.school}</Text>
              </View>
            ))}
          </View>
        )}

        {data.skills && data.skills.length > 0 && (
          <View>
            <Text style={atsStyles.sectionTitle}>Skills</Text>
            <Text style={atsStyles.skills}>{data.skills.join(', ')}</Text>
          </View>
        )}

        {data.languages && data.languages.length > 0 && (
          <View>
            <Text style={atsStyles.sectionTitle}>LANGUAGES</Text>
            <Text style={atsStyles.skills}>{data.languages.join(', ')}</Text>
          </View>
        )}

        {data.hobbies && data.hobbies.length > 0 && (
          <View>
            <Text style={atsStyles.sectionTitle}>HOBBIES</Text>
            <Text style={atsStyles.skills}>{data.hobbies.join(', ')}</Text>
          </View>
        )}
      </Page>
    </Document>
  );
};

export const AtsOptimizedCoverLetter = ({ data, color }: { data: CoverLetterData; color?: ColorPalette }) => {
  return (
    <Document>
      <Page size="A4" style={atsStyles.page}>
        <View style={atsStyles.header}>
          <Text style={atsStyles.name}>{data.name || data.fullName || 'John Doe'}</Text>
          <Text style={atsStyles.contact}>{data.contact || ''}</Text>
        </View>

        <View style={{ marginTop: 20, marginBottom: 20 }}>
          <Text style={atsStyles.text}>{data.date}</Text>
        </View>

        <View style={{ marginBottom: 20 }}>
          <Text style={atsStyles.text}>{data.recipientName}</Text>
          {data.recipientTitle && <Text style={atsStyles.text}>{data.recipientTitle}</Text>}
          <Text style={atsStyles.text}>{data.companyName || data.recipientCompany}</Text>
          {data.recipientAddress && <Text style={atsStyles.text}>{data.recipientAddress}</Text>}
        </View>

        <View style={{ marginBottom: 15 }}>
          <Text style={atsStyles.text}>{data.greeting}</Text>
        </View>

        <View style={{ marginBottom: 20 }}>
          <Text style={atsStyles.text}>
            {data.bodyParagraphs ? data.bodyParagraphs.join('\n\n') : ''}
          </Text>
        </View>

        <View>
          <Text style={atsStyles.text}>{data.signOff || data.closing}</Text>
          <Text style={[atsStyles.text, { marginTop: 20 }]}>{data.name || data.fullName || 'John Doe'}</Text>
        </View>
      </Page>
    </Document>
  );
};
