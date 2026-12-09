const { prisma } = require("./db");
// Return the jobs that match every filter that was given, ordered by id.
async function searchJobs(filters = {
}) {}
if (require.main === module) {
  // Change the filters here to try your code on the seeded data: npm start
  searchJobs({ city: "Pune", minSalary: 50000 })
    .then((jobs) => console.log(jobs))
    .catch((err) => console.error(err))
    .finally(() => prisma.$disconnect());
}
module.exports = { searchJobs }