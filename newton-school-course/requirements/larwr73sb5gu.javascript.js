const { prisma } = require("./db");
// Return the jobs that match every filter that was given, ordered by id.
async function searchJobs(filters = {}) {
  const { city, minSalary, remote } = filters || {};
  const where = {};
  if (city !== undefined) {
    where.city = city;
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