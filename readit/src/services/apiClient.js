export const graphqlEndpoint = '/graphql';

export const progressQuery = `
  query MyProgress {
    me {
      id
      username
      name
      progress {
        lessonId
        completedAt
      }
    }
  }
`;

export const markLessonCompleteMutation = `
  mutation MarkLessonComplete($lessonId: ID!) {
    markLessonComplete(lessonId: $lessonId) {
      lessonId
      completedAt
    }
  }
`;

export const apiNotes = [
  'The current app calls the REST API in api/server.js for username/password auth and progress writes.',
  'The API stores password hashes and salts in Oracle; plaintext passwords are never saved.',
  'A GraphQL schema draft is included as a future gateway option once the REST slice is stable.',
];
