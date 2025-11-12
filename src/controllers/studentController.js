const fs = require('fs');
const path = require('path');

exports.getStudentDetails = (req, res) => {
    const studentName = req.query.name;

    // 1. Check if name query is provided
    if (!studentName) {
        return res.status(400).json({
            error: 'Bad Request: Please provide a student name in the query (e.g. ?name=John)',
        });
    }

    try {
        // 2. Read and parse the students.json file
        const filePath = path.join(__dirname, '../data/students.json');
        const data = fs.readFileSync(filePath, 'utf8');
        const students = JSON.parse(data);

        // 3. Find student by name (case-insensitive)
        const student = students.find(
            (stu) => stu.name.toLowerCase() === studentName.toLowerCase()
        );

        // 4. Return response
        if (!student) {
            return res.status(404).json({
                error: `Student named "${studentName}" not found.`,
            });
        }

        res.status(200).json({
            message: 'Student found successfully',
            student,
        });
    } catch (error) {
        // 5. Handle file read or parse errors
        res.status(500).json({
            error: 'Internal Server Error: Unable to read students file.',
            details: error.message,
        });
    }
};
