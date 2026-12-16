import db from "../db.js"

export function addExam(req, res) {
  const {year, type, filename, pdfBlob} = req.body

  db.prepare("")
}

export function loadExams(req, res) {
  const data = db.prepare("SELECT * FROM exams")

  if (data.lenght <= 0) {
    res.json("no exams where found")
  }
  else if (!data) {
    res.json("exams not exist")
  }
  else{
    res.json(data)
  }
}