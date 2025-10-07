import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';

Font.register({ family: 'Helvetica' });

const styles = StyleSheet.create({
  page: { flexDirection: 'column', backgroundColor: '#fff', padding: 30, fontFamily: 'Helvetica', fontSize: 10 },
  header: { fontSize: 16, textAlign: 'center', marginBottom: 5, fontWeight: 'bold' },
  dateRange: { fontSize: 11, textAlign: 'center', marginBottom: 15 },
  sectionTitle: { fontSize: 13, fontWeight: 'bold', marginTop: 15, marginBottom: 10, textDecoration: 'underline' },
  summaryContainer: { flexDirection: 'row', gap: 20, marginBottom: 20, marginTop: 10 },
  summaryBox: { border: '1px solid #000', padding: 8, minWidth: 120 },
  summaryText: { fontSize: 11, fontWeight: 'bold' },
  table: { marginBottom: 15, borderStyle: 'solid', borderWidth: 1, borderColor: '#000' },
  tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#000', minHeight: 20 },
  tableHeader: { backgroundColor: '#e0e0e0', fontWeight: 'bold' },
  tableCell: { padding: 4, fontSize: 9, borderRightWidth: 1, borderRightColor: '#000', justifyContent: 'center' },
  lastCell: { borderRightWidth: 0 },
  col1: { width: '35%' },
  col2: { width: '12%' },
  col3: { width: '10%' },
  practiceHeader: { fontSize: 11, fontWeight: 'bold', marginTop: 15, marginBottom: 8, textDecoration: 'underline' },
  totalPatientsText: { fontSize: 10, marginBottom: 10, fontStyle: 'italic' }
});

const ReportPDF = ({ reportData, startDate, endDate }) => {
  if (!reportData) return <Document><Page><Text>No data available</Text></Page></Document>;

  const divisions = reportData ? Object.entries(reportData).map(([name, data]) => ({
  name,
  totalOnboarded: parseInt(data.totalOnboarded || 0),
  programs: data.programs || [],
  practices: Object.entries(data.practices || {}).map(([pName, pPrograms]) => ({
    name: pName,
    programs: pPrograms
  }))
})) : [];

  const totalOnboarded = divisions.reduce((sum, d) => sum + d.totalOnboarded, 0);
  const totalAccountCreated = divisions.reduce((sum, d) => sum + d.programs.reduce((s, p) => s + (p.accountCreated || 0), 0), 0);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.header}>Onboarded Report</Text>
        <Text style={styles.dateRange}>{startDate || '-'} - {endDate || '-'}</Text>

        <Text style={styles.sectionTitle}>Division & Programme Summary</Text>
        <View style={styles.summaryContainer}>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryText}>Total Onboarded</Text>
            <Text style={styles.summaryText}>{totalOnboarded}</Text>
          </View>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryText}>Account Created</Text>
            <Text style={styles.summaryText}>{totalAccountCreated}</Text>
          </View>
        </View>

        <View style={styles.table}>
          <View style={[styles.tableRow, styles.tableHeader]}>
            <Text style={[styles.tableCell, styles.col1]}>Division</Text>
            <Text style={[styles.tableCell, styles.col2]}>Account Created</Text>
            <Text style={[styles.tableCell, styles.col1, styles.lastCell]}>Programme</Text>
          </View>
          {divisions.map((div, idx) =>
            div.programs.map((prog, pIdx) => (
              <View style={styles.tableRow} key={`${idx}-${pIdx}`}>
                <Text style={[styles.tableCell, styles.col1]}>{pIdx === 0 ? div.name : ''}</Text>
                <Text style={[styles.tableCell, styles.col2]}>{prog.accountCreated || 0}</Text>
                <Text style={[styles.tableCell, styles.col1, styles.lastCell]}>{prog.programName}</Text>
              </View>
            ))
          )}
        </View>

        <Text style={styles.sectionTitle}>Practice-level & Source Split</Text>
        {divisions.map((div, divIdx) => (
          <View key={divIdx} wrap={false}>
            <Text style={styles.practiceHeader}>{div.name}</Text>
            <Text style={styles.totalPatientsText}>Total Patients: {div.totalOnboarded}</Text>
            {div.practices.map((practice, pIdx) => (
              <View key={pIdx} style={{ marginBottom: 15 }}>
                <View style={styles.table}>
                  <View style={[styles.tableRow, styles.tableHeader]}>
                    <Text style={[styles.tableCell, styles.col1]}>Practice</Text>
                    <Text style={[styles.tableCell, styles.col1]}>Programme</Text>
                    <Text style={[styles.tableCell, styles.col3]}>Total</Text>
                    <Text style={[styles.tableCell, styles.col3]}>Total Onboarded</Text>
                    <Text style={[styles.tableCell, styles.col3]}>SMS</Text>
                    <Text style={[styles.tableCell, styles.col3]}>WhatsApp</Text>
                    <Text style={[styles.tableCell, styles.col3, styles.lastCell]}>Other</Text>
                  </View>
                  {practice.programs.map((prog, progIdx) => (
                    <View style={styles.tableRow} key={progIdx}>
                      <Text style={[styles.tableCell, styles.col1]}>{progIdx === 0 ? practice.name : ''}</Text>
                      <Text style={[styles.tableCell, styles.col1]}>{prog.programmeName}</Text>
                      <Text style={[styles.tableCell, styles.col3]}>0</Text>
                      <Text style={[styles.tableCell, styles.col3]}>{prog.onboardedCount || 0}</Text>
                      <Text style={[styles.tableCell, styles.col3]}>0</Text>
                      <Text style={[styles.tableCell, styles.col3]}>0</Text>
                      <Text style={[styles.tableCell, styles.col3, styles.lastCell]}>0</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        ))}
      </Page>
    </Document>
  );
};

export default ReportPDF;
