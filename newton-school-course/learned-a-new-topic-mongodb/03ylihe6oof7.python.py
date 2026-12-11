// Insert a new document into the 'databaseTopicsCovered' collection
db.databaseTopicsCovered.insertOne({
  topics: "mongoDB_basics",
  practise: false,
  advancedTopics: []
});