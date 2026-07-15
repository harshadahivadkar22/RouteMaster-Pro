export const dummyData = {
  profiles: [
    { id: '101', name: 'Alice Smith', email: 'alice@example.com', role: 'Admin', department: 'Engineering', status: 'Active', avatar: 'AS' },
    { id: '102', name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor', department: 'Content', status: 'Offline', avatar: 'BJ' },
    { id: '103', name: 'Charlie Brown', email: 'charlie@example.com', role: 'Viewer', department: 'Marketing', status: 'Active', avatar: 'CB' },
  ],
  services: [
    { id: '5', name: 'Cloud Hosting', description: 'Scalable cloud infrastructure', category: 'Infrastructure', price: '$49.99/mo', features: ['99.9% Uptime', 'SSD Storage'], status: 'Available' },
    { id: '6', name: 'Database Management', description: 'Managed SQL and NoSQL', category: 'Database', price: '$29.99/mo', features: ['Automated Backups', 'High Availability'], status: 'Available' },
    { id: '7', name: 'Security Audit', description: 'Comprehensive system review', category: 'Security', price: '$199.99/once', features: ['Penetration Testing', 'Compliance Report'], status: 'Unavailable' },
  ],
  users: [
    { id: '22', name: 'Diana Prince', role: 'Manager', email: 'diana@example.com', phone: '555-0101', department: 'Sales' },
    { id: '23', name: 'Evan Wright', role: 'Developer', email: 'evan@example.com', phone: '555-0102', department: 'Engineering' },
    { id: '24', name: 'Fiona Gallagher', role: 'Designer', email: 'fiona@example.com', phone: '555-0103', department: 'Design' },
  ],
  blogs: [
    { id: '12', title: 'React Router v6 Best Practices', author: 'Jane Doe', date: 'Oct 12, 2023', content: 'In this post, we explore the new features...', category: 'Development' },
    { id: '13', title: 'Mastering Tailwind CSS', author: 'John Smith', date: 'Nov 05, 2023', content: 'Tailwind CSS utility classes provide...', category: 'Design' },
    { id: '14', title: 'The Future of Web Apps', author: 'Alice Smith', date: 'Dec 01, 2023', content: 'Single page applications are evolving...', category: 'Technology' },
  ],
  products: [
    { id: '10', name: 'Ergonomic Keyboard', price: '$129.00', category: 'Hardware', rating: '4.8/5', description: 'A comfortable split keyboard for long coding sessions.' },
    { id: '11', name: 'Ultra-wide Monitor', price: '$499.00', category: 'Hardware', rating: '4.9/5', description: '34-inch curved display for ultimate productivity.' },
    { id: '12', name: 'Wireless Mouse', price: '$59.00', category: 'Accessories', rating: '4.5/5', description: 'Precision tracking and ergonomic design.' },
  ]
};

// Helper function to get valid IDs for next/prev logic
export const getValidIds = (category) => {
  return dummyData[category]?.map(item => item.id) || [];
};
