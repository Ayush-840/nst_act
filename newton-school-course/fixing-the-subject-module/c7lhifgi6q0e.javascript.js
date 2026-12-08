const subject = {
    name: "AP",
    getDuration() {
        return "6 Months";
    },
    fullForm(code) {
        const subjects= {
            AP: "Advanced Programming",
            DSA: "Data Structures and Algorithms",
            DBMS: "Database Management System",
            OS: "Operating Systems"
        };
        return subjects[AP,DSA]
    }
};
module.exports={subject}