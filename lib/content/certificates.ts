export interface Certificate {
  slug: string;
  title: string;
  issuer: string;
  context: string;
  date?: string;
  verifyUrl?: string;
}

export const certificates: Certificate[] = [
  {
    slug: 'oracle-oci-2025-ai-foundations',
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle University',
    context: 'Cloud AI fundamentals including machine learning, deep learning, and Oracle OCI services.',
    date: 'April 10, 2025',
  },
  {
    slug: 'machine-learning-specialization',
    title: 'Machine Learning Specialization',
    issuer: 'Stanford / DeepLearning.AI (Andrew Ng)',
    context: 'Fundamental and applied Machine Learning concepts including supervised and unsupervised learning.',
  },
  {
    slug: 'ibm-python-for-data-science-ai-development',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM via Coursera',
    context: 'Data Science and AI foundations using Python. Data handling and model basics.',
  },
  {
    slug: 'ibm-data-engineering-foundations',
    title: 'Data Engineering Foundations',
    issuer: 'IBM via Coursera',
    context: 'Fundamentals of data engineering, data lifecycle, and big data ecosystems.',
  },
  {
    slug: 'hackerrank-sql-intermediate',
    title: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    context: 'Advanced SQL queries, joins, subqueries, and database optimization.',
    date: 'April 10, 2025',
  },
  {
    slug: 'uc-san-diego-introduction-to-big-data',
    title: 'Introduction to Big Data',
    issuer: 'UC San Diego via Coursera',
    context: 'Big data concepts, Hadoop ecosystem, and distributed computing fundamentals.',
    date: 'July 31, 2020',
    verifyUrl: 'https://coursera.org/verify/XE6RRLFEBB2A',
  },
];
