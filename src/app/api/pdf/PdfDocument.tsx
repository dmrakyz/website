import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer"
import type { Resume } from "@/types/resume"

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: "Helvetica", fontSize: 9 },
  header: { marginBottom: 12 },
  name: { fontSize: 20, fontFamily: "Helvetica-Bold", marginBottom: 2 },
  jobTitle: { fontSize: 10, color: "#2563eb", marginBottom: 4 },
  contact: { fontSize: 8, color: "#64748b" },
  section: { marginTop: 10 },
  sectionTitle: {
    fontSize: 8, fontFamily: "Helvetica-Bold", textTransform: "uppercase",
    letterSpacing: 1, color: "#2563eb",
    borderBottomWidth: 0.5, borderBottomColor: "#bfdbfe", paddingBottom: 2, marginBottom: 6,
  },
  expRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 1 },
  expPosition: { fontFamily: "Helvetica-Bold", fontSize: 9 },
  expCompany: { fontSize: 8, color: "#475569" },
  expDate: { fontSize: 8, color: "#94a3b8" },
  bullet: { flexDirection: "row", marginTop: 2 },
  bulletDot: { width: 10, color: "#2563eb" },
  bulletText: { flex: 1, color: "#334155" },
  summaryText: { color: "#334155", lineHeight: 1.5 },
  skillRow: { flexDirection: "row", marginBottom: 2 },
  skillCat: { fontFamily: "Helvetica-Bold", width: 80, color: "#1e293b" },
  skillItems: { flex: 1, color: "#475569" },
})

function formatDate(d: string) {
  if (!d) return ""
  const [year, month] = d.split("-")
  return new Date(Number(year), Number(month) - 1).toLocaleDateString("en-US", { month: "short", year: "numeric" })
}

export function PdfDocument({ resume }: { resume: Resume }) {
  const { personalInfo: pi, experience, education, skills, projects } = resume
  const contactParts = [pi.email, pi.phone, pi.location, pi.linkedin, pi.github, pi.website].filter(Boolean)

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{pi.name || "Your Name"}</Text>
          {pi.title ? <Text style={styles.jobTitle}>{pi.title}</Text> : null}
          <Text style={styles.contact}>{contactParts.join("  ·  ")}</Text>
        </View>

        {pi.summary ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <Text style={styles.summaryText}>{pi.summary}</Text>
          </View>
        ) : null}

        {experience.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {experience.map(exp => (
              <View key={exp.id} style={{ marginBottom: 8 }}>
                <View style={styles.expRow}>
                  <Text style={styles.expPosition}>{exp.position}</Text>
                  <Text style={styles.expDate}>
                    {formatDate(exp.startDate)}{exp.startDate ? "–" : ""}{exp.current ? "Present" : formatDate(exp.endDate)}
                  </Text>
                </View>
                <Text style={styles.expCompany}>{exp.company}{exp.location ? ` — ${exp.location}` : ""}</Text>
                {exp.bullets.filter(Boolean).map((b, i) => (
                  <View key={i} style={styles.bullet}>
                    <Text style={styles.bulletDot}>·</Text>
                    <Text style={styles.bulletText}>{b}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        ) : null}

        {education.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {education.map(edu => (
              <View key={edu.id} style={{ marginBottom: 4, flexDirection: "row", justifyContent: "space-between" }}>
                <View>
                  <Text style={{ fontFamily: "Helvetica-Bold", fontSize: 9 }}>{edu.institution}</Text>
                  <Text style={{ fontSize: 8, color: "#475569" }}>
                    {edu.degree}{edu.field ? ` in ${edu.field}` : ""}{edu.gpa ? ` — GPA: ${edu.gpa}` : ""}
                  </Text>
                </View>
                <Text style={{ fontSize: 8, color: "#94a3b8" }}>{formatDate(edu.graduationDate)}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {skills.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            {skills.map(group => (
              <View key={group.id} style={styles.skillRow}>
                {group.category ? <Text style={styles.skillCat}>{group.category}:</Text> : null}
                <Text style={styles.skillItems}>{group.items.join(", ")}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {projects.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Projects</Text>
            {projects.map(p => (
              <View key={p.id} style={{ marginBottom: 4 }}>
                <Text style={{ fontFamily: "Helvetica-Bold", fontSize: 9 }}>
                  {p.name}{p.technologies.length > 0 ? `  (${p.technologies.join(", ")})` : ""}
                </Text>
                {p.description ? <Text style={{ fontSize: 8, color: "#475569" }}>{p.description}</Text> : null}
              </View>
            ))}
          </View>
        ) : null}
      </Page>
    </Document>
  )
}
