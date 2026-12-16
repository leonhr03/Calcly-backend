import db from "../db.js"

export function addExam(req, res) {
  const {year, type, filename, pdfBlob} = req.body

  db.prepare("")
}

export function loadExams(req, res) {
  const data = db.prepare("SELECT id, year, type, filename FROM exams").all()

  if (data.length === 0) {
    res.json("no exams were found")
  } else {
    res.json(data)
  }
}
