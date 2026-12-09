}
  if (minSalary !== undefined) {
    where.salary = { gte: minSalary };
  }
  if (remote !== undefined) {
    where.remote = remote;
  }
  return prisma.job.findMany({
    where,
    orderBy: {
      id: "asc",
    },
  });
}
if (require.main === module) {
  // Change the filters here to try your code on the seeded data: npm start
  searchJobs({ city: "Pune", minSalary: 50000 })
    .then((jobs) => console.log(jobs))
    .catch((err) => console.error(err))
    .finally(() => prisma.$disconnect());
}
module.exports = { searchJobs };
    where.city = city;
  if (city !== undefined) {
  const where = {};
  const { city, minSalary, remote } = filters || {};
async function searchJobs(filters = {}) {
// Return the jobs that match every filter that was given, ordered by id.
const { prisma } = require("./db");