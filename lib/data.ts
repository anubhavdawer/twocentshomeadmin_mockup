export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  signupDate: string;
  avatar?: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  status: "active" | "inactive";
  createdDate: string;
  images: string[];
  seller: {
    id: string;
    name: string;
    email: string;
  };
}

export const users: User[] = [
  {
    id: "usr_001",
    name: "Sarah Johnson",
    email: "sarah.johnson@example.com",
    phone: "+1 (555) 123-4567",
    signupDate: "2024-01-15",
  },
  {
    id: "usr_002",
    name: "Mike Chen",
    email: "mike.chen@example.com",
    phone: "+1 (555) 234-5678",
    signupDate: "2024-01-20",
  },
  {
    id: "usr_003",
    name: "Emily Davis",
    email: "emily.davis@example.com",
    phone: "+1 (555) 345-6789",
    signupDate: "2024-02-01",
  },
  {
    id: "usr_004",
    name: "James Wilson",
    email: "james.wilson@example.com",
    phone: "+1 (555) 456-7890",
    signupDate: "2024-02-10",
  },
  {
    id: "usr_005",
    name: "Lisa Brown",
    email: "lisa.brown@example.com",
    phone: "+1 (555) 567-8901",
    signupDate: "2024-02-15",
  },
  {
    id: "usr_006",
    name: "David Lee",
    email: "david.lee@example.com",
    phone: "+1 (555) 678-9012",
    signupDate: "2024-02-20",
  },
  {
    id: "usr_007",
    name: "Amanda Taylor",
    email: "amanda.taylor@example.com",
    phone: "+1 (555) 789-0123",
    signupDate: "2024-03-01",
  },
  {
    id: "usr_008",
    name: "Robert Martinez",
    email: "robert.martinez@example.com",
    phone: "+1 (555) 890-1234",
    signupDate: "2024-03-05",
  },
];

export const listings: Listing[] = [
  {
    id: "lst_001",
    title: "Vintage Camera",
    description:
      "Beautiful vintage film camera in excellent condition. Comes with original leather case and manual. Perfect for collectors or photography enthusiasts looking for a classic shooting experience.",
    price: 299,
    status: "active",
    createdDate: "2024-02-15",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
      "https://images.unsplash.com/photo-1495121605193-b116b5b9c5fe?w=400",
    ],
    seller: {
      id: "usr_001",
      name: "Sarah Johnson",
      email: "sarah.johnson@example.com",
    },
  },
  {
    id: "lst_002",
    title: "Leather Jacket",
    description:
      "Premium leather jacket, size M. Barely worn, in near-perfect condition. Classic motorcycle style with quality hardware and soft inner lining.",
    price: 189,
    status: "active",
    createdDate: "2024-02-18",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
    ],
    seller: {
      id: "usr_002",
      name: "Mike Chen",
      email: "mike.chen@example.com",
    },
  },
  {
    id: "lst_003",
    title: "Gaming Console",
    description:
      "Latest generation gaming console with two controllers and 5 popular games included. All in original packaging with receipts.",
    price: 450,
    status: "inactive",
    createdDate: "2024-02-20",
    images: [
      "https://images.unsplash.com/photo-1486401899868-0e435ed85128?w=400",
    ],
    seller: {
      id: "usr_003",
      name: "Emily Davis",
      email: "emily.davis@example.com",
    },
  },
  {
    id: "lst_004",
    title: "Mechanical Keyboard",
    description:
      "RGB mechanical keyboard with Cherry MX Blue switches. Great for gaming and typing. Includes wrist rest and extra keycaps.",
    price: 149,
    status: "active",
    createdDate: "2024-02-25",
    images: [
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400",
    ],
    seller: {
      id: "usr_004",
      name: "James Wilson",
      email: "james.wilson@example.com",
    },
  },
  {
    id: "lst_005",
    title: "Mountain Bike",
    description:
      "Full suspension mountain bike, 29-inch wheels. Recently serviced with new brake pads and tires. Perfect for trail riding.",
    price: 850,
    status: "active",
    createdDate: "2024-03-01",
    images: [
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400",
    ],
    seller: {
      id: "usr_005",
      name: "Lisa Brown",
      email: "lisa.brown@example.com",
    },
  },
  {
    id: "lst_006",
    title: "Acoustic Guitar",
    description:
      "Handcrafted acoustic guitar with solid spruce top. Rich, warm tone. Includes hardshell case and capo.",
    price: 399,
    status: "active",
    createdDate: "2024-03-05",
    images: [
      "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400",
    ],
    seller: {
      id: "usr_006",
      name: "David Lee",
      email: "david.lee@example.com",
    },
  },
  {
    id: "lst_007",
    title: "Standing Desk",
    description:
      "Electric standing desk with memory presets. 60x30 inch bamboo top. Whisper-quiet motor with smooth height adjustment.",
    price: 549,
    status: "inactive",
    createdDate: "2024-03-08",
    images: [
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400",
    ],
    seller: {
      id: "usr_007",
      name: "Amanda Taylor",
      email: "amanda.taylor@example.com",
    },
  },
  {
    id: "lst_008",
    title: "Designer Watch",
    description:
      "Luxury automatic watch with sapphire crystal. Stainless steel case with leather band. Comes with original box and papers.",
    price: 1299,
    status: "active",
    createdDate: "2024-03-10",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    ],
    seller: {
      id: "usr_008",
      name: "Robert Martinez",
      email: "robert.martinez@example.com",
    },
  },
];
