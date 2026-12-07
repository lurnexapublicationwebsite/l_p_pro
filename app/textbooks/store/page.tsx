"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Lock,
  FileText,
  ShoppingBag,
  ArrowLeft,
  CheckCircle2,
  Truck,
  ShieldCheck,
  Award,
  Sparkles,
  Search,
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  Clock,
  User,
  Download
} from "lucide-react";
import Link from "next/link";
import RentalPlanSelector from "@/components/Textbooks/RentalPlanSelector";
import { RentalPlan } from "@/lib/data/rentals";
import { slugifyBookTitle } from "@/lib/data/books";
import { downloadAndroidApk, useIsAndroidDevice } from "@/lib/androidApp";

interface TextbookDetails {
  id: string;
  title: string;
  code: string;
  slug?: string;
  description: string;
  price: number;
  digitalPrice?: number;
  coverImg?: string;
  previewPdfUrl?: string;
  customPreviewPdfDataUrl?: string;
  tableOfContents?: string[];
  authors: string;
  pages: number;
  isbn: string;
  isbnDigital: string;
  pdfFileName: string;
  tag?: string; // e.g. "Best Seller", "Trending", "Staff Pick"
  stockStatus: "in-stock" | "low-stock" | "out-of-stock";
  stockCount?: number;
}

const PUBLISHED_BOOKS: TextbookDetails[] = [
  {
    id: "1",
    title: "Indian Mineral Import Policy Options: An Economywide Analysis",
    code: "MP",
    description: "This study presents a comprehensive and data-driven examination of India's mineral import landscape, offering a distinctive economy-wide perspective. By integrating long-term trade trends with advanced simulation and modelling techniques, it evaluates the real economic implications of mineral import decisions on output, employment, prices, and trade dynamics. Covering a wide spectrum of critical minerals and situating India within the global resource ecosystem, the study provides a balanced and policy-relevant framework for understanding the interplay between domestic production and strategic imports.",
    price: 699,
    authors: "Badri Narayanan Gopalakrishnan, Vishnu Dasgupta, Kannan Kumar",
    pages: 88,
    isbn: "978-81-685077-7-7",
    isbnDigital: "N/A",
    pdfFileName: "minerals.pdf",
    tag: "Trending",
    stockStatus: "in-stock"
  },
  {
    id: "2",
    title: "MACHINE LEARNING: A STRUCTURED APPROACH TO ALGORITHMS AND INTELLIGENT SYSTEMS",
    code: "ML",
    description: "This book offers a systematic and in-depth exploration of machine learning, designed to help readers build a strong foundation while progressing toward advanced applications. It begins by introducing the core principles of machine learning, including data representation, statistical thinking, and the fundamental paradigms of supervised, unsupervised, and reinforcement learning.",
    price: 599,
    authors: "Dr. Halavath Balaji, Jogu Saritha, Pallavi B",
    pages: 231,
    isbn: "978-81-685077-3-9",
    isbnDigital: "978-81-903315-7-9",
    pdfFileName: "ml.pdf",
    tag: "Best Seller",
    stockStatus: "in-stock"
  },
  {
    id: "3",
    title: "DATABASE MANAGEMENT SYSTEMS: CONCEPTS, DESIGN AND IMPLEMENTATION",
    code: "DB",
    description: "This textbook provides a comprehensive and structured introduction to the fundamental concepts, design principles, and implementation techniques of Database Management Systems (DBMS). It is designed to guide learners from foundational topics such as data models and relational theory to advanced areas including SQL, schema refinement (normalization), and transaction management.",
    price: 649,
    authors: "Dr. Halavath Balaji, Jogu Saritha, Pallavi B",
    pages: 248,
    isbn: "978-81-685077-5-3",
    isbnDigital: "978-81-903315-4-8",
    pdfFileName: "dbms.pdf",
    tag: "Staff Pick",
    stockStatus: "in-stock"
  },
  {
    id: "5",
    title: "PRINCIPLES OF MICROECONOMICS FOR BUSINESS AND MANAGEMENT",
    code: "PM",
    description: "This textbook provides a comprehensive and structured introduction to the core principles of microeconomics tailored for business and management. It covers demand and supply analysis, consumer behavior, production theory, market structures, factor pricing, and real-world managerial decision making.",
    price: 599,
    authors: "Dr. Aruna Kumar Dash",
    pages: 277,
    isbn: "978-81-685077-1-5",
    isbnDigital: "978-81-903315-5-5",
    pdfFileName: "microeconomics.pdf",
    tag: "New Release",
    stockStatus: "in-stock"
  },
  {
    id: "6",
    title: "FOUNDATIONS OF ARTIFICIAL INTELLIGENCE: CONCEPTS, TECHNIQUES AND APPLICATIONS",
    code: "AI",
    description: "This book provides a comprehensive foundation in Artificial Intelligence, exploring intelligent agents, state-space search algorithms, knowledge representation, machine learning paradigms, reasoning systems, and ethical AI implications for next-generation intelligent applications.",
    price: 399,
    authors: "Dr. P. Manikandan, Dr. P. Renukadevi, Dr. J. Nashreen Begum, Dr. D. Banumathy",
    pages: 142,
    isbn: "978-81-685077-4-6",
    isbnDigital: "978-81-903315-3-1",
    pdfFileName: "ai.pdf",
    tag: "New Release",
    stockStatus: "in-stock"
  },
  {
    id: "7",
    title: "DATA STREAMING AND ANALYSIS",
    code: "DS",
    description: "This textbook offers an in-depth exploration of real-time data streaming architectures, processing engines, and advanced analytics methods essential for modern data-driven ecosystems. It covers foundational stream processing concepts, distributed messaging systems, event-driven architectures, and scalable analytics algorithms.",
    price: 449,
    authors: "Dr. P. Renukadevi, Dr. Chinmaya Kumar Swain, Dr. Archana Sasi, Mr. Shahad P",
    pages: 199,
    isbn: "978-81-685077-8-4",
    isbnDigital: "978-81-903315-1-7",
    pdfFileName: "data_streaming_and_analysis.pdf",
    tag: "New Release",
    stockStatus: "in-stock"
  },
  {
    id: "8",
    title: "PYTHON PROGRAMMING: PRINCIPLES AND PRACTICE",
    code: "PY",
    description: "This book provides a comprehensive and hands-on foundation in Python programming, designed for students, educators, and software development professionals. It covers essential syntax, core data structures, object-oriented concepts, and practical problem-solving techniques. Emphasizing real-world applications, industry coding standards, and algorithmic thinking, the text guides readers through structured examples and project-oriented learning to build proficiency in modern Python software development.",
    price: 599,
    authors: "Dr. Prakash Shanmurthy, Dr. J. Somasekar, Mr. Vaibhav Prabhakar Raibole, Mr. Shiva Prasad Munukuntla",
    pages: 355,
    isbn: "978-81-685077-2-2",
    isbnDigital: "978-81-903315-6-2",
    pdfFileName: "python_programming.pdf",
    tag: "New Release",
    stockStatus: "in-stock"
  },
  {
    id: "9",
    title: "NOSQL DATABASES USING MONGODB",
    code: "NS",
    description: "This textbook provides a comprehensive and practical exploration of NoSQL database systems with a primary focus on MongoDB. It covers foundational document store concepts, schema design strategies, CRUD operations, aggregation frameworks, indexing, and enterprise scalability.",
    price: 299,
    authors: "Dr. Sujeet S. Jagtap",
    pages: 197,
    isbn: "N/A",
    isbnDigital: "978-81-903315-8-6",
    pdfFileName: "nosql.pdf",
    tag: "Digital Exclusive",
    stockStatus: "in-stock"
  },
  {
    id: "4",
    title: "ENTREPRENEURSHIP DEVELOPMENT: CONCEPTS TO CREATION",
    code: "ED",
    description: "This book provides a comprehensive and practical roadmap for aspiring entrepreneurs, students, and professionals who aim to transform ideas into successful ventures. It covers key theories, traits of successful entrepreneurs, and the evolving role of innovation in today's dynamic business environment, guiding readers from opportunity identification to business model development and resource mobilization.",
    price: 549,
    authors: "Dr. V Padmaja, Dr. C Udaya Kumar, Dr. Archan Mitra",
    pages: 172,
    isbn: "978-81-903315-0-0",
    isbnDigital: "978-81-903315-2-4",
    pdfFileName: "entrepreneurship.pdf",
    tag: "New Release",
    stockStatus: "in-stock"  },
  {
    id: "12",
    title: "C PROGRAMMING In 24 Days",
    code: "CP",
    description: "This textbook presents the fundamentals of the C programming language in a structured, classroom-tested format designed for beginners. It covers program structure, tokens, operators, expressions, control flow, arrays, strings, functions, structures, pointers, and preprocessor directives through practical examples.",
    price: 350,
    digitalPrice: 200,
    authors: "Dr. M. Sayeekumar, Dr. C. Poongodi",
    pages: 139,
    isbn: "978-81-180403-5-4",
    isbnDigital: "N/A",
    pdfFileName: "CPROGRAMMING.pdf",
    coverImg: "/portal_coverpages/CPROGRAMMING.jpeg",
    previewPdfUrl: "/published_books/previews/CPROGRAMMING.pdf",
    tag: "New Release",
    stockStatus: "in-stock"
  },
  {
    id: "13",
    title: "Data Analytics for Business: Concepts, Methods, Visualization, and AI-Driven Decision Making",
    code: "DA",
    description: "This book introduces the foundational concepts, practical methods, visualization techniques, and AI-driven frameworks essential for modern business analytics. It connects analytical concepts with business questions, covering descriptive, diagnostic, predictive, and prescriptive analytics alongside industry tools like SQL, Excel, Power BI, Tableau, R, and Python.",
    price: 599,
    digitalPrice: 299,
    authors: "Dr Chinmaya Kumar Swain, Dr Abhilash Ponnam, Dr Guru Prasad, Mr Tulasi Ram",
    pages: 389,
    isbn: "978-81-180403-3-0",
    isbnDigital: "978-81-180403-4-7",
    pdfFileName: "data-analytics.pdf",
    coverImg: "/portal_coverpages/data_analytics.jpeg",
    previewPdfUrl: "/published_books/previews/data-analytics.pdf",
    tag: "Featured",
    stockStatus: "in-stock"
  },
  {
    id: "14",
    title: "Parallel and Distributed Computing",
    code: "PD",
    description: "This textbook provides a comprehensive and practical introduction to parallel and distributed computing, covering parallel architectures, memory coherence, algorithm design, distributed system models, consistency and consensus, modern programming frameworks (POSIX Threads, OpenMP, CUDA, MPI, Apache Hadoop, Apache Spark), Linux PC cluster engineering, and parallel computing for Artificial Intelligence.",
    price: 499,
    digitalPrice: 249,
    authors: "Dr. Sunil Babu Melingi",
    pages: 255,
    isbn: "978-81-180403-6-1",
    isbnDigital: "N/A",
    pdfFileName: "pdc.pdf",
    coverImg: "/portal_coverpages/pdc.jpeg",
    previewPdfUrl: "/published_books/previews/pdc.pdf",
    tag: "New Release",
    stockStatus: "in-stock"
  },
  {
    id: "15",
    title: "Fundamental of Power BI",
    code: "PB",
    description: "This practical textbook provides a step-by-step guide to Microsoft Power BI, covering installation, importing diverse data sources (Excel, CSV, TXT, PDF, XML, JSON, Web, OData, SQL), data bonding and modelling, DAX fundamentals, Power Query data cleaning and combining, advanced visualizations, and interactive business dashboard creation.",
    price: 459,
    digitalPrice: 229,
    authors: "Dr. P. Guru Prasad, Dr. Krishna Babu Sambaru, Manikanta Brahma Teja Juthuga",
    pages: 174,
    isbn: "978-81-180403-7-8",
    isbnDigital: "N/A",
    pdfFileName: "fpb.pdf",
    coverImg: "/portal_coverpages/fpb.jpeg",
    previewPdfUrl: "/published_books/previews/fpb.pdf",
    tag: "New Release",
    stockStatus: "in-stock"
  },
  {
    id: "16",
    title: "Prompt Engineering for PhD Research",
    code: "PE",
    description: "This practical guide bridges traditional doctoral research methodology with modern AI-assisted scholarship. It equips PhD scholars, postgraduate researchers, and supervisors with systematic prompt engineering frameworks for literature discovery, gap identification, research design, statistical and qualitative data analysis, thesis and journal paper writing, peer-review simulation, and ethical, hallucination-resistant AI workflows.",
    price: 699,
    digitalPrice: 349,
    authors: "Dr. J. Somasekar, Dr. Doris Ifeoma Ogueri, Dr. Thachakorn Komol, Dr. Chibueze Callistus Duru",
    pages: 197,
    isbn: "978-81-180403-8-5",
    isbnDigital: "N/A",
    pdfFileName: "pe.pdf",
    coverImg: "/portal_coverpages/pe.jpeg",
    previewPdfUrl: "/published_books/previews/pe.pdf",
    tag: "New Release",
    stockStatus: "in-stock"
  }
];

interface CartItem {
  id: string;
  title: string;
  price: number;
  coverImg: string;
  quantity: number;
  format?: 'physical' | 'soft';
  plan?: string;
}

const resolveBookCover = (book: TextbookDetails): string => {
  if (book.coverImg && book.coverImg.trim()) return book.coverImg;
  if (book.id === "2") return "/portal_coverpages/ml.jpeg";
  if (book.id === "3") return "/portal_coverpages/dbms.jpeg";
  if (book.id === "5") return "/portal_coverpages/microeconomics.jpeg";
  if (book.id === "6") return "/portal_coverpages/ai.jpeg";
  if (book.id === "7") return "/portal_coverpages/data_streaming.jpeg";
  if (book.id === "8") return "/portal_coverpages/python_programming.jpeg";
  if (book.id === "9") return "/portal_coverpages/nosql.jpeg";
  if (book.id === "4") return "/portal_coverpages/entrepreneurship.jpeg";
  if (book.id === "12") return "/portal_coverpages/CPROGRAMMING.jpeg";
  if (book.id === "13") return "/portal_coverpages/data_analytics.jpeg";
  if (book.id === "14") return "/portal_coverpages/pdc.jpeg";
  if (book.id === "15") return "/portal_coverpages/fpb.jpeg";
  if (book.id === "16") return "/portal_coverpages/pe.jpeg";
  return "/portal_coverpages/minerals.jpeg";
};

const getPhysicalPrice = (plan: string, bookId?: string, bookObj?: TextbookDetails | null): number => {
  const basePrice = bookObj?.price !== undefined
    ? Number(bookObj.price)
    : (PUBLISHED_BOOKS.find(b => b.id === bookId)?.price ?? 649);
  if (bookId === "3") {
    if (plan === "caselet") return 99;
    if (plan === "book_caselet") return basePrice + 90;
    return basePrice;
  }
  if (bookId === "5") {
    if (plan === "caselet") return 99;
    if (plan === "book_caselet") return basePrice + 90;
    return basePrice;
  }
  return basePrice;
};

const getSoftCopyPrice = (plan: string, bookId?: string, bookObj?: TextbookDetails | null): number => {
  if (bookObj?.digitalPrice !== undefined && Number(bookObj.digitalPrice) > 0 && plan === "book_only") {
    return Number(bookObj.digitalPrice);
  }
  if (bookId === "1") {
    if (plan === "book_only") return 499;
    return 499;
  }
  if (bookId === "3") {
    const baseSoft = bookObj?.digitalPrice ? Number(bookObj.digitalPrice) : 299;
    if (plan === "book_only") return baseSoft;
    if (plan === "caselet") return 49;
    if (plan === "book_caselet") return baseSoft + 40;
  }
  if (bookId === "5") {
    const baseSoft = bookObj?.digitalPrice ? Number(bookObj.digitalPrice) : 299;
    if (plan === "book_only") return baseSoft;
    if (plan === "caselet") return 49;
    if (plan === "book_caselet") return baseSoft + 40;
  }
  if (bookId === "2") {
    if (plan === "book_only") return 249;
  }
  if (bookId === "7") {
    if (plan === "book_only") return 219;
    return 219;
  }
  if (bookId === "8") {
    if (plan === "book_only") return 299;
    return 299;
  }
  if (bookId === "9") {
    if (plan === "book_only") return 299;
    return 299;
  }
  if (bookId === "4") {
    if (plan === "book_only") return 269;
    return 269;
  }
  if (bookId === "12") {
    if (plan === "book_only") return 200;
    return 200;
  }
  if (bookId === "13") {
    if (plan === "book_only") return 299;
    return 299;
  }
  if (bookId === "14") {
    if (plan === "book_only") return 249;
    return 249;
  }
  if (bookId === "15") {
    if (plan === "book_only") return 229;
    return 229;
  }
  if (bookId === "16") {
    if (plan === "book_only") return 349;
    return 349;
  }
  if (bookId === "6") {
    const baseSoft = bookObj?.digitalPrice ? Number(bookObj.digitalPrice) : 199;
    if (plan === "book_only") return baseSoft;
    if (plan === "caselet") return 60;
    if (plan === "book_caselet") return baseSoft + 96;
    return baseSoft;
  }
  if (bookObj?.digitalPrice !== undefined && Number(bookObj.digitalPrice) > 0) {
    return Number(bookObj.digitalPrice);
  }
  let price = 399;
  switch (plan) {
    case "book_only": price = 230; break;
    case "caselet": price = 60; break;
    case "book_caselet": price = 265; break;
    default: price = 399;
  }
  return price;
};

export default function BookstorePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [publishedPdfs, setPublishedPdfs] = useState<string[]>([]);
  const [storeCatalogBooks, setStoreCatalogBooks] = useState<TextbookDetails[]>(PUBLISHED_BOOKS);
  const [deletedBookIds, setDeletedBookIds] = useState<string[]>([]);
  const [selectedBookForPreview, setSelectedBookForPreview] = useState<TextbookDetails | null>(null);
  const [isPreviewPdfLoaded, setIsPreviewPdfLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Plan Selection States
  const [selectedBookForPurchase, setSelectedBookForPurchase] = useState<TextbookDetails | null>(null);
  const [purchaseFormat, setPurchaseFormat] = useState<"physical" | "soft" | null>(null);
  const [selectedSoftOption, setSelectedSoftOption] = useState<string>("book_only"); // default
  const [selectedPortalOnlyOption, setSelectedPortalOnlyOption] = useState<string>("complete");
  const [modalMode, setModalMode] = useState<'buy' | 'cart'>('buy');

  // Rental Selection State
  const [selectedBookForRental, setSelectedBookForRental] = useState<TextbookDetails | null>(null);
  const [isRentalModalOpen, setIsRentalModalOpen] = useState(false);

  // User session state
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [showLoginPromptModal, setShowLoginPromptModal] = useState(false);
  const [pendingBuyBook, setPendingBuyBook] = useState<{ book: TextbookDetails; format: 'physical' | 'soft'; plan: string } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Captures the browser's native install prompt for the reading app (its manifest is linked
  // from this route's layout) so the "Get the App" button can install directly.
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<any>(null);
  const [isStandaloneApp, setIsStandaloneApp] = useState(false);
  const isAndroid = useIsAndroidDevice();
  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsStandaloneApp(
      window.matchMedia("(display-mode: standalone)").matches || (window.navigator as any).standalone === true
    );
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
  }, []);

  // Always downloads the Android APK directly — never navigates away from the store.
  const handleDownloadApp = () => {
    downloadAndroidApk();
  };

  const getLoggedInUser = () => {
    if (typeof window === "undefined") return null;
    try {
      const rawUser = sessionStorage.getItem("lurnexa_current_user");
      if (!rawUser || rawUser === "null" || rawUser === "undefined") return null;
      const parsed = JSON.parse(rawUser);
      if (parsed && typeof parsed === "object" && (parsed.email || parsed.accessId || parsed.mobileNumber || parsed.id || parsed.name)) {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  };

  useEffect(() => {
    fetchPublishedBooks();
    // Load Cart from localStorage
    const savedCart = localStorage.getItem("lurnexa_store_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (err) {
        console.error("Failed to parse cart storage:", err);
      }
    }
    // Load logged-in user session
    const loggedInUser = getLoggedInUser();
    if (loggedInUser) {
      setCurrentUser(loggedInUser);
    } else {
      setCurrentUser(null);
    }
  }, []);

  const handleProceedToBuy = (book: TextbookDetails, format: 'physical' | 'soft', plan: string) => {
    const user = getLoggedInUser();

    if (!user) {
      setPendingBuyBook({ book, format, plan });
      setShowLoginPromptModal(true);
      return;
    }

    router.push(`/textbooks/store/checkout?bookId=${book.id}&format=${format}&plan=${plan}`);
  };

  const handleCartCheckout = () => {
    const user = getLoggedInUser();

    if (!user) {
      setPendingBuyBook(null);
      setShowLoginPromptModal(true);
      return;
    }

    router.push(`/textbooks/store/checkout?format=${cart[0]?.format || 'physical'}&plan=${cart[0]?.plan || 'physical'}`);
  };

  useEffect(() => {
    setSelectedSoftOption("book_only");
  }, [selectedBookForPurchase]);

  useEffect(() => {
    setIsPreviewPdfLoaded(false);
  }, [selectedBookForPreview]);

  const saveCartToStorage = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem("lurnexa_store_cart", JSON.stringify(updatedCart));
  };

  const safeJson = async (r: Response | null) => {
    if (!r || !r.ok) return null;
    const ct = r.headers.get("content-type") || "";
    if (!ct.includes("application/json")) return null;
    try {
      return await r.json();
    } catch {
      return null;
    }
  };

  const fetchPublishedBooks = async () => {
    try {
      const [res, catalogRes] = await Promise.all([
        fetch("/api/textbooks/published").catch(() => null),
        fetch("/api/textbooks/catalog").catch(() => null)
      ]);
      const data = await safeJson(res);
      if (data) {
        setPublishedPdfs(data.files || []);
      }
      const catalogData = await safeJson(catalogRes);

      const allDeleted = Array.isArray(catalogData?.deletedIds)
        ? catalogData.deletedIds.map(String)
        : [];
      setDeletedBookIds(allDeleted);

      if (catalogData && Array.isArray(catalogData?.publicBooks)) {
        setStoreCatalogBooks(
          catalogData.publicBooks
            .filter((b: any) => !allDeleted.includes(String(b.id)))
            .map((b: any) => ({
              id: String(b.id),
              title: b.title || "Untitled Textbook",
              code: b.code || "BK",
              description: b.description || "",
              price: Number(b.price) || 599,
              digitalPrice: b.digitalPrice !== undefined ? Number(b.digitalPrice) : undefined,
              coverImg: b.coverImg || "",
              previewPdfUrl: b.previewPdfUrl || `/published_books/previews/${b.pdfFileName || "minerals.pdf"}`,
              customPreviewPdfDataUrl: b.customPreviewPdfDataUrl || "",
              tableOfContents: Array.isArray(b.tableOfContents) ? b.tableOfContents : [],
              authors: b.authors || "Lurnexa Academic Press",
              pages: Number(b.pages) || 220,
              isbn: b.isbn || "N/A",
              isbnDigital: b.isbnDigital || "N/A",
              pdfFileName: b.pdfFileName || "minerals.pdf",
              tag: b.tag || "New Release",
              stockStatus: b.stockStatus || "in-stock"
            }))
        );
      }
    } catch (err) {
      console.warn("Failed to fetch published books:", err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage("");
    }, 3000);
  };

  // Cart Handlers
  const handleAddToCart = (book: TextbookDetails, format: 'physical' | 'soft' = 'physical', plan: string = 'physical', price?: number) => {
    const coverImg = resolveBookCover(book);

    const finalPrice = price !== undefined ? price : book.price;
    const planLabel = format === "physical" ? "Paperback" : `Digital Copy - ${plan.replace(/_/g, " ").toUpperCase()}`;
    const displayTitle = `${book.title} (${planLabel})`;

    const existingIdx = cart.findIndex(item => item.id === book.id && (item as any).format === format && (item as any).plan === plan);
    if (existingIdx !== -1) {
      const updated = [...cart];
      updated[existingIdx].quantity += 1;
      saveCartToStorage(updated);
    } else {
      const newItem: CartItem = {
        id: book.id,
        title: displayTitle,
        price: finalPrice,
        coverImg,
        quantity: 1,
        format,
        plan
      } as any;
      saveCartToStorage([...cart, newItem]);
    }
    showToast(`"${book.title.slice(0, 30)}..." added to cart!`);
  };

  const handleAddRentalToCart = (book: TextbookDetails, plan: RentalPlan, action: 'buy_now' | 'add_to_cart') => {
    if (action === 'buy_now') {
      setIsRentalModalOpen(false);
      router.push(`/textbooks/store/checkout?bookId=${book.id}&format=rental&plan=${plan.planCode}`);
      return;
    }

    const coverImg = resolveBookCover(book);

    const displayTitle = `${book.title} (Digital Rental - ${plan.displayName})`;

    const existingIdx = cart.findIndex(item => item.id === book.id && (item as any).format === 'rental' && (item as any).plan === plan.planCode);
    if (existingIdx !== -1) {
      const updated = [...cart];
      updated[existingIdx].quantity += 1;
      saveCartToStorage(updated);
    } else {
      const newItem: CartItem = {
        id: book.id,
        title: displayTitle,
        price: plan.price,
        coverImg,
        quantity: 1,
        format: 'rental' as any,
        plan: plan.planCode
      };
      saveCartToStorage([...cart, newItem]);
    }

    setIsRentalModalOpen(false);
    showToast(`"${book.title.slice(0, 25)}..." rental (${plan.displayName}) added to cart!`);
  };

  const handleRemoveFromCart = (bookId: string) => {
    const updated = cart.filter(item => item.id !== bookId);
    saveCartToStorage(updated);
  };

  const handleUpdateQuantity = (bookId: string, qty: number) => {
    if (qty < 1) {
      handleRemoveFromCart(bookId);
      return;
    }
    const updated = cart.map(item => {
      if (item.id === bookId) {
        return { ...item, quantity: Math.min(99, qty) };
      }
      return item;
    });
    saveCartToStorage(updated);
  };

  // Cart Calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const isDigitalCart = cart.some(item => (item as any).format === "soft" || (item as any).format === "rental");
  const cartGst = isDigitalCart ? Math.round(cartSubtotal * 0.18) : 0;
  const cartOnlineFee = isDigitalCart ? Math.round((cartSubtotal + cartGst) * 0.02) : 0;
  const cartShipping = isDigitalCart ? 0 : 50;
  const cartTotal = cartSubtotal + cartGst + cartOnlineFee + cartShipping;
  const totalCartQty = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Filter books list
  const combinedStoreBooks = storeCatalogBooks.filter(b => !deletedBookIds.includes(String(b.id)));

  const filteredBooks = combinedStoreBooks.filter(book => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery) ||
      book.isbnDigital.includes(searchQuery);

    if (activeCategory === "All") return matchesSearch;
    if (activeCategory === "Best Sellers") return matchesSearch && book.tag === "Best Seller";
    if (activeCategory === "New Releases") return matchesSearch; // All published textbooks are new releases
    if (activeCategory === "Trending") return matchesSearch && book.tag === "Trending";
    return matchesSearch;
  });

  const isSynchronized = publishedPdfs.includes("minerals.pdf");

  if (!mounted) {
    return <div className="min-h-screen bg-[#F8FAFC]" />;
  }

  return (
    <div suppressHydrationWarning className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans pb-24 antialiased selection:bg-fuchsia-500/10 selection:text-fuchsia-600">

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-lg border border-slate-800 flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 size={16} className="text-[#10B981]" />
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}

      {/* 1. HERO HEADER AREA */}
      <div className="bg-white border-b border-[#E2E8F0] pt-12 pb-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-fuchsia-50 border border-fuchsia-100 text-fuchsia-600 text-[10px] font-extrabold uppercase tracking-wider">
              <ShoppingBag size={12} />
              <span>Academic Textbook Store</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
              Lurnexa Publications
            </h1>
            <p className="text-[#64748B] text-sm max-w-2xl font-medium">
              Browse and order peer-reviewed academic works. We publish high-quality physical textbooks and deliver them nationwide.
            </p>
          </div>

          <div className="flex items-center flex-wrap gap-3">
            {currentUser ? (
              <Link
                href="/textbooks/portal/login?view=mybooks"
                className="inline-flex items-center gap-1.5 bg-fuchsia-600 hover:bg-fuchsia-700 text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-all shadow-md shrink-0"
              >
                <BookOpen size={14} />
                <span>My Bookshelf ({currentUser.name})</span>
              </Link>
            ) : (
              <Link
                href="/textbooks/portal/login"
                className="inline-flex items-center gap-1.5 bg-fuchsia-50 hover:bg-fuchsia-100 text-fuchsia-700 px-4 py-2.5 rounded-lg text-xs font-bold border border-fuchsia-200/80 transition-all shadow-sm shrink-0"
              >
                <User size={14} />
                <span>Log In / Access Portal</span>
              </Link>
            )}

            <Link
              href="/textbooks"
              className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-[#64748B] hover:text-[#0F172A] px-4 py-2.5 rounded-lg text-xs font-bold border border-[#E2E8F0] transition-all shadow-sm shrink-0"
            >
              <ArrowLeft size={14} />
              <span>Back to Textbooks</span>
            </Link>

            {isAndroid && !isStandaloneApp && (
              <button
                onClick={handleDownloadApp}
                className="inline-flex items-center gap-1.5 bg-slate-950 hover:bg-slate-800 text-white px-4 py-2.5 rounded-lg text-xs font-bold transition-all shadow-md shrink-0"
              >
                <Download size={14} />
                <span>Get the App</span>
              </button>
            )}

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-[#0F172A] hover:bg-slate-850 text-white font-bold p-3 rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-1.5"
            >
              <ShoppingCart size={16} />
              {totalCartQty > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-fuchsia-600 text-white text-[9px] font-black rounded-full h-5 w-5 flex items-center justify-center border border-white">
                  {totalCartQty}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-10">

        {/* Category Controls & Search */}
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 mb-8">
          {/* Tabs */}
          <div className="bg-[#F1F5F9] p-1 rounded-xl flex gap-1 self-start">
            {["All", "Best Sellers", "New Releases", "Trending"].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeCategory === category
                  ? "bg-white text-[#0F172A] shadow-sm"
                  : "text-[#64748B] hover:text-[#0F172A]"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative flex-grow max-w-md">
            <input
              type="text"
              placeholder="Search by title, author, or ISBN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#E2E8F0] text-[#0F172A] rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-fuchsia-500 shadow-sm"
            />
            <Search size={14} className="absolute left-3.5 top-3.5 text-[#64748B]" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-3.5 text-[#64748B] hover:text-slate-800"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 space-y-4">
            <div className="h-10 w-10 border-4 border-fuchsia-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-[#64748B] text-sm font-semibold">Loading bookstore catalog...</p>
          </div>
        ) : !isSynchronized ? (
          <div className="max-w-md mx-auto text-center py-20 bg-white rounded-2xl border border-[#E2E8F0] shadow-sm">
            <BookOpen size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-[#0F172A] mb-2">Bookstore Synchronizing</h3>
            <p className="text-[#64748B] text-xs px-6">
              Our bookstore catalog is currently synchronizing. Please check back in a few moments.
            </p>
          </div>
        ) : filteredBooks.length === 0 ? (
          <div className="max-w-md mx-auto text-center py-20 bg-white rounded-2xl border border-[#E2E8F0] shadow-sm">
            <Search size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-[#0F172A] mb-2">No Textbooks Found</h3>
            <p className="text-[#64748B] text-xs px-6">
              We couldn't find any textbooks matching your search criteria. Try modifying your keywords.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBooks.map((bookItem) => {
              const coverImg = resolveBookCover(bookItem);

              return (
                <div
                  key={bookItem.id}
                  className="bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group relative"
                >
                  {/* Promo Tag */}
                  {bookItem.tag && (
                    <span className="absolute top-3 right-3 z-10 text-[8px] text-white font-extrabold uppercase tracking-wider bg-fuchsia-600 px-2 py-0.5 rounded shadow-sm">
                      {bookItem.tag}
                    </span>
                  )}

                  <div className="space-y-4">
                    {/* Cover presentation */}
                    <div
                      onClick={() => setSelectedBookForPreview(bookItem)}
                      className="w-full aspect-[4/5] rounded-xl bg-gradient-to-tr from-slate-100 to-fuchsia-50/40 flex items-center justify-center border border-[#E2E8F0]/50 shadow-inner relative hover:scale-[1.01] transition-all duration-300 cursor-pointer overflow-hidden p-5"
                    >
                      <div className="relative h-full aspect-[1/1.4] shadow-[0_10px_20px_-5px_rgba(0,0,0,0.15)] rounded-r overflow-hidden transition-transform duration-300 group-hover:scale-[1.02]">
                        <img
                          src={coverImg}
                          className="w-full h-full object-fill"
                          alt={bookItem.title}
                        />
                        <div className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-black/20 via-black/5 to-transparent" />
                        <div className="absolute inset-y-0 left-2.5 w-[1px] bg-white/10" />
                      </div>
                      <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="bg-white text-[10px] font-bold text-[#0F172A] px-3 py-2 rounded-lg flex items-center gap-1 shadow-md">
                          <FileText size={10} className="text-fuchsia-600" /> Preview Sample
                        </span>
                      </div>
                    </div>

                    {/* Meta & Info */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {bookItem.stockStatus === "low-stock" ? (
                          <span className="text-[8px] text-amber-600 font-extrabold uppercase tracking-widest bg-amber-50 border border-amber-200/50 px-1.5 py-0.5 rounded">
                            Only {bookItem.stockCount || 2} Left
                          </span>
                        ) : bookItem.stockStatus === "out-of-stock" ? (
                          <span className="text-[8px] text-red-600 font-extrabold uppercase tracking-widest bg-red-50 border border-red-200/50 px-1.5 py-0.5 rounded">
                            Out of Stock
                          </span>
                        ) : (
                          <span className="text-[8px] text-emerald-600 font-extrabold uppercase tracking-widest bg-emerald-50 border border-emerald-200/50 px-1.5 py-0.5 rounded">
                            In Stock
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {bookItem.isbn && bookItem.isbn !== "N/A" && (
                          <span className="text-[7px] text-[#64748B] font-mono bg-slate-50 px-1.5 py-0.5 rounded border border-[#E2E8F0]">
                            PB ISBN: {bookItem.isbn}
                          </span>
                        )}
                        <span className="text-[7px] text-[#64748B] font-mono bg-slate-50 px-1.5 py-0.5 rounded border border-[#E2E8F0]">
                          Digital ISBN: {bookItem.isbnDigital}
                        </span>
                      </div>

                      <div className="h-10 flex items-center">
                        <Link
                          href={`/textbooks/${bookItem.slug || slugifyBookTitle(bookItem.title)}`}
                          className="text-sm font-bold text-[#0F172A] line-clamp-2 leading-snug hover:text-fuchsia-600 transition-colors duration-200 block"
                          title={bookItem.title}
                        >
                          {bookItem.title}
                        </Link>
                      </div>

                      <p className="text-[11px] text-[#64748B] font-semibold line-clamp-1">
                        By {bookItem.authors}
                      </p>

                      <p className="text-[11px] text-[#64748B] line-clamp-2 leading-relaxed">
                        {bookItem.description}
                      </p>
                    </div>
                  </div>

                  {/* Pricing and CTAs */}
                  <div className="pt-4 mt-4 border-t border-[#E2E8F0] space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg font-black text-[#0F172A]">₹{bookItem.price}</span>
                        <span className="text-[10px] text-slate-500 font-medium">paperback</span>
                      </div>
                      <button
                        onClick={() => {
                          setSelectedBookForRental(bookItem);
                          setIsRentalModalOpen(true);
                        }}
                        className="text-[10px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-0.5 rounded-full transition-all flex items-center gap-1 border border-indigo-200/60"
                      >
                        <Clock size={10} />
                        <span>Rent from ₹59</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        onClick={() => {
                          setSelectedBookForRental(bookItem);
                          setIsRentalModalOpen(true);
                        }}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-xl text-[9px] text-center flex items-center justify-center gap-1 transition-all col-span-1 shadow-sm"
                      >
                        <Clock size={10} />
                        <span>Rent</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedBookForPurchase(bookItem);
                          setPurchaseFormat(bookItem.id === "9" || bookItem.isbn === "N/A" ? "soft" : null);
                          setModalMode("cart");
                        }}
                        className="bg-slate-50 hover:bg-slate-100 border border-[#E2E8F0] text-[#0F172A] font-bold py-2 rounded-xl text-[9px] text-center flex items-center justify-center gap-1 transition-all"
                      >
                        <ShoppingCart size={10} className="text-[#64748B]" />
                        <span>Cart</span>
                      </button>
                      <button
                        onClick={() => {
                          setSelectedBookForPurchase(bookItem);
                          setPurchaseFormat(bookItem.id === "9" || bookItem.isbn === "N/A" ? "soft" : null);
                          setModalMode("buy");
                        }}
                        className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold py-2 rounded-xl text-[9px] text-center flex items-center justify-center gap-1 transition-all active:scale-98"
                      >
                        <ShoppingBag size={10} />
                        <span>Buy</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. PDF PREVIEW MODAL */}
      {selectedBookForPreview && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E2E8F0] rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative">

            {/* Header */}
            <div className="p-5 border-b border-[#E2E8F0] flex justify-between items-center bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-8 rounded bg-gradient-to-br from-fuchsia-600 to-fuchsia-800 flex items-center justify-center font-mono text-[8px] font-black text-white shrink-0">
                  {selectedBookForPreview.code}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F172A] line-clamp-1">{selectedBookForPreview.title}</h3>
                  <p className="text-[10px] text-[#64748B] font-bold uppercase tracking-wider">
                    Contents Preview & Details (Protected)
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedBookForPreview(null)}
                className="text-[#64748B] hover:text-[#0F172A] p-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-[#E2E8F0] transition-all font-bold text-xs"
              >
                ✕ Close
              </button>
            </div>

            {/* Content area */}
            <div className="flex-grow flex flex-col md:flex-row min-h-[450px] max-h-[75vh] overflow-hidden bg-slate-50">

              {/* Left Details Panel */}
              <div className="w-full md:w-[320px] p-5 bg-white border-r border-[#E2E8F0] flex flex-col justify-between overflow-y-auto space-y-4 shrink-0">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1">
                    <span className="text-[8px] text-fuchsia-600 font-extrabold uppercase tracking-widest bg-fuchsia-50 border border-fuchsia-200/50 px-1.5 py-0.5 rounded">
                      Peer-Reviewed
                    </span>
                    <span className="text-[8px] text-[#64748B] font-bold uppercase tracking-widest bg-slate-50 border border-[#E2E8F0] px-1.5 py-0.5 rounded">
                      PB: {selectedBookForPreview.isbn} | Digital: {selectedBookForPreview.isbnDigital}
                    </span>
                  </div>

                  <h3 className="text-sm font-extrabold text-[#0F172A] leading-snug">
                    {selectedBookForPreview.title}
                  </h3>

                  <div className="text-[10px] font-semibold text-[#64748B]">
                    By <span className="text-[#0F172A] font-bold">{selectedBookForPreview.authors}</span>
                  </div>

                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    {selectedBookForPreview.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 text-[10px] py-2.5 border-y border-[#E2E8F0]">
                    <div>
                      <span className="block text-[8px] font-bold text-[#64748B] uppercase tracking-wider">Pages</span>
                      <span className="font-semibold text-[#0F172A]">{selectedBookForPreview.pages} Pages</span>
                    </div>
                    <div>
                      <span className="block text-[8px] font-bold text-[#64748B] uppercase tracking-wider">Language</span>
                      <span className="font-semibold text-[#0F172A]">English</span>
                    </div>
                  </div>

                  {selectedBookForPreview.tableOfContents && selectedBookForPreview.tableOfContents.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <span className="block text-[9px] font-extrabold text-fuchsia-600 uppercase tracking-wider">
                        Chapters / Modules ({selectedBookForPreview.tableOfContents.length})
                      </span>
                      <ul className="space-y-1 max-h-36 overflow-y-auto pr-1 text-[10px] text-[#475569] bg-slate-50 p-2.5 rounded-xl border border-[#E2E8F0]">
                        {selectedBookForPreview.tableOfContents.map((ch, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 leading-snug">
                            <CheckCircle2 size={11} className="text-fuchsia-600 mt-0.5 shrink-0" />
                            <span>{ch}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="space-y-2 pt-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-black text-[#0F172A]">₹{selectedBookForPreview.price}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setSelectedBookForPurchase(selectedBookForPreview);
                        setSelectedBookForPreview(null);
                        setPurchaseFormat(null);
                        setModalMode("cart");
                      }}
                      className="bg-slate-50 hover:bg-slate-100 border border-[#E2E8F0] text-[#0F172A] font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1 transition-all"
                    >
                      <ShoppingCart size={14} className="text-[#64748B]" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      onClick={() => {
                        setSelectedBookForPurchase(selectedBookForPreview);
                        setSelectedBookForPreview(null);
                        setPurchaseFormat(null);
                        setModalMode("buy");
                      }}
                      className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-extrabold text-xs py-2.5 rounded-xl shadow transition-all block text-center"
                    >
                      Buy Book Options
                    </button>
                  </div>
                </div>
              </div>

              {/* Right PDF Viewer Panel */}
              <div className="flex-grow p-4 bg-slate-100 flex flex-col justify-between overflow-hidden">
                {!isPreviewPdfLoaded ? (
                  <div className="w-full h-full min-h-[350px] bg-white rounded-2xl border border-slate-200/80 p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-sm">
                    <div className="w-16 h-16 rounded-2xl bg-fuchsia-50 border border-fuchsia-200 flex items-center justify-center text-fuchsia-600 shadow-sm">
                      <FileText size={32} />
                    </div>
                    <div className="space-y-1.5 max-w-sm">
                      <h4 className="text-sm font-bold text-[#0F172A] line-clamp-2">{selectedBookForPreview.title}</h4>
                      <p className="text-xs text-[#64748B]">
                        Verified Sample Preview &bull; {selectedBookForPreview.pages} Pages
                      </p>
                      <p className="text-[11px] text-[#94A3B8] leading-relaxed pt-1">
                        Click below to view the authentic sample module and textbook overview in your browser.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsPreviewPdfLoaded(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold text-xs shadow-md shadow-fuchsia-500/20 transition-all cursor-pointer active:scale-95"
                    >
                      <FileText size={15} />
                      <span>Load Sample PDF Preview</span>
                    </button>
                    <div className="flex items-center gap-1.5 text-[10px] text-[#64748B] pt-2">
                      <Lock size={12} className="text-fuchsia-600 shrink-0" />
                      <span>Protected academic preview. Complete book delivered post-purchase.</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col h-full space-y-2">
                    <div className="flex items-center justify-between pb-1 shrink-0">
                      <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider flex items-center gap-1.5">
                        <FileText size={12} className="text-fuchsia-600" /> Live Sample Viewer
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsPreviewPdfLoaded(false)}
                        className="text-[10px] font-semibold text-slate-500 hover:text-slate-800 bg-white border border-slate-200 px-2.5 py-1 rounded-lg transition-all hover:bg-slate-50"
                      >
                        Unload PDF
                      </button>
                    </div>
                    <iframe
                      src={
                        selectedBookForPreview.customPreviewPdfDataUrl
                          ? selectedBookForPreview.customPreviewPdfDataUrl
                          : `/api/textbooks/preview-pdf?bookId=${encodeURIComponent(
                              selectedBookForPreview.id
                            )}#toolbar=0&navpanes=0&view=FitH`
                      }
                      className="w-full flex-grow min-h-[350px] border-0 rounded-xl shadow-sm bg-white"
                      title="Sample Book PDF Viewer"
                    />
                  </div>
                )}
                <div className="bg-white p-2.5 border border-[#E2E8F0] flex items-center gap-2 mt-2 rounded-xl shrink-0">
                  <Lock size={12} className="text-fuchsia-600 shrink-0" />
                  <p className="text-[9px] text-[#64748B] font-semibold leading-normal">
                    This sample preview contains selected pages only. Complete textbook will be delivered via tracked physical parcel post-payment.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* 4. SLIDE OVER CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)} />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-[#E2E8F0]">

              {/* Cart Header */}
              <div className="p-6 border-b border-[#E2E8F0] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingCart size={18} className="text-fuchsia-600" />
                  <h2 className="text-base font-bold text-[#0F172A]">Shopping Cart ({totalCartQty})</h2>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-900 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center space-y-3">
                    <ShoppingCart size={40} className="text-slate-300" />
                    <p className="text-xs font-semibold text-[#64748B]">Your cart is currently empty</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-colors"
                    >
                      Browse Books
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-4 p-3 border border-[#E2E8F0] rounded-2xl bg-white">
                      <div className="h-20 w-14 shrink-0 rounded-lg overflow-hidden border border-slate-100 shadow-sm relative p-1 bg-slate-50">
                        <img src={item.coverImg} alt={item.title} className="w-full h-full object-cover rounded" />
                      </div>
                      <div className="flex-grow flex flex-col justify-between space-y-2">
                        <div>
                          <h4 className="text-xs font-bold text-[#0F172A] line-clamp-1 leading-tight">{item.title}</h4>
                          <span className="text-xs font-extrabold text-fuchsia-600 mt-1 block">₹{item.price}</span>
                        </div>

                        <div className="flex items-center justify-between">
                          {/* Quantity control */}
                          <div className="flex items-center bg-slate-50 border border-[#E2E8F0] rounded-lg px-1.5 py-0.5">
                            <button
                              onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                              className="p-0.5 text-slate-500 hover:text-slate-900 transition-colors"
                            >
                              <Minus size={10} />
                            </button>
                            <input
                              type="text"
                              inputMode="numeric"
                              pattern="[0-9]*"
                              value={item.quantity}
                              onChange={(e) => {
                                const valStr = e.target.value.replace(/\D/g, "");
                                if (valStr === "") return;
                                handleUpdateQuantity(item.id, parseInt(valStr, 10));
                              }}
                              className="w-6 text-center text-[10px] font-black text-[#0F172A] bg-transparent border-0 p-0 focus:ring-0 focus:outline-none"
                            />
                            <button
                              onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-0.5 text-slate-500 hover:text-slate-900 transition-colors"
                            >
                              <Plus size={10} />
                            </button>
                          </div>

                          {/* Delete Item */}
                          <button
                            onClick={() => handleRemoveFromCart(item.id)}
                            className="p-1 text-slate-400 hover:text-red-500 rounded transition-colors"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className="border-t border-[#E2E8F0] bg-slate-50 p-6 space-y-4 font-semibold text-xs text-slate-700">
                  <div className="space-y-2.5">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="text-[#0F172A] font-bold">₹{cartSubtotal}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST Tax (18%)</span>
                      <span className="text-[#0F172A] font-bold">₹{cartGst}</span>
                    </div>
                    {cartOnlineFee > 0 && (
                      <div className="flex justify-between">
                        <span>Online Processing Fee (2%)</span>
                        <span className="text-[#0F172A] font-bold">₹{cartOnlineFee}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Shipping Charge</span>
                      <span className="text-[#0F172A] font-bold">₹{cartShipping}</span>
                    </div>
                    <div className="border-t border-[#E2E8F0] pt-3 flex justify-between text-[#0F172A] font-extrabold text-sm">
                      <span>Grand Total</span>
                      <span className="text-fuchsia-600 font-black">₹{cartTotal}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCartCheckout}
                    className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-extrabold text-xs py-3 rounded-xl shadow transition-all block text-center mt-2 cursor-pointer"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* 5. BUY OPTIONS SELECTION MODAL */}
      {selectedBookForPurchase && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/40 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-[#E2E8F0] rounded-3xl w-full max-w-xl shadow-2xl p-6 relative animate-scaleIn flex flex-col max-h-[90vh]">

            {/* Header */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-100 shrink-0">
              <div>
                <h3 className="text-lg font-black text-slate-900">Choose Purchase Option</h3>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5">{selectedBookForPurchase.title}</p>
              </div>
              <button
                onClick={() => {
                  setSelectedBookForPurchase(null);
                  setPurchaseFormat(null);
                }}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className="flex-1 overflow-y-auto py-4 space-y-6 pr-1">
              {/* Selector Card Choice */}
              {selectedBookForPurchase.id === "9" || selectedBookForPurchase.isbn === "N/A" ? (
                <div className="grid grid-cols-1 gap-4">
                  <div
                    onClick={() => setPurchaseFormat("soft")}
                    className="border-2 border-fuchsia-600 bg-fuchsia-50/20 rounded-2xl p-4 cursor-pointer transition-all flex flex-col items-center gap-2"
                  >
                    <BookOpen size={24} className="text-fuchsia-600" />
                    <span className="text-xs font-bold text-slate-900">Digital Copy (Exclusive)</span>
                    <span className="text-[10px] text-slate-500 font-medium text-center">Read online in student portal with screenshot blocking. GST & online fees apply.</span>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4">
                  <div
                    onClick={() => setPurchaseFormat("physical")}
                    className={`border-2 rounded-2xl p-4 cursor-pointer transition-all flex flex-col items-center gap-2 hover:border-fuchsia-500/50 ${purchaseFormat === "physical"
                      ? "border-fuchsia-600 bg-fuchsia-50/20"
                      : "border-slate-200"
                      }`}
                  >
                    <ShoppingBag size={24} className={purchaseFormat === "physical" ? "text-fuchsia-600" : "text-slate-400"} />
                    <span className="text-xs font-bold text-slate-900">Paperback</span>
                    <span className="text-[10px] text-slate-500 font-medium text-center">Printed textbook delivered by parcel. Shipping charges apply.</span>
                  </div>

                  <div
                    onClick={() => setPurchaseFormat("soft")}
                    className={`border-2 rounded-2xl p-4 cursor-pointer transition-all flex flex-col items-center gap-2 hover:border-fuchsia-500/50 ${purchaseFormat === "soft"
                      ? "border-fuchsia-600 bg-fuchsia-50/20"
                      : "border-slate-200"
                      }`}
                  >
                    <BookOpen size={24} className={purchaseFormat === "soft" ? "text-fuchsia-600" : "text-slate-400"} />
                    <span className="text-xs font-bold text-slate-900">Digital Copy</span>
                    <span className="text-[10px] text-slate-500 font-medium text-center">Read online in student portal with screenshot blocking. GST & online fees apply.</span>
                  </div>
                </div>
              )}

              {/* Format Sub-plans */}
              {purchaseFormat && (
                <div className="space-y-4 bg-slate-50/70 p-4 border border-slate-100 rounded-2xl animate-fadeIn">
                  <span className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Select Plan Package {["3", "5"].includes(selectedBookForPurchase?.id || "") && "(Multiselect Available)"}
                  </span>

                  <div className="space-y-2.5">
                    {["3", "5"].includes(selectedBookForPurchase?.id || "") ? (
                      <>
                        {/* Book Checkbox */}
                        <div
                          onClick={() => {
                            const isBookOn = selectedSoftOption === "book_only" || selectedSoftOption === "book_caselet";
                            const isCaseletOn = selectedSoftOption === "caselet" || selectedSoftOption === "book_caselet";
                            if (isBookOn && !isCaseletOn) {
                              setSelectedSoftOption("caselet");
                            } else if (isBookOn && isCaseletOn) {
                              setSelectedSoftOption("caselet");
                            } else {
                              setSelectedSoftOption(isCaseletOn ? "book_caselet" : "book_only");
                            }
                          }}
                          className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${selectedSoftOption === "book_only" || selectedSoftOption === "book_caselet"
                            ? 'bg-white border-fuchsia-600 shadow-sm text-slate-900'
                            : 'bg-slate-100/70 border-slate-200 text-slate-500 hover:border-slate-300'
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={selectedSoftOption === "book_only" || selectedSoftOption === "book_caselet"}
                              readOnly
                              className="w-4 h-4 rounded text-fuchsia-600 accent-fuchsia-600 cursor-pointer"
                            />
                            <div>
                              <span className="text-xs font-bold block">Book</span>
                              <span className="text-[10px] text-slate-500">
                                {purchaseFormat === "soft" ? "Digital PDF Textbook" : "Paperback Printed Book"}
                              </span>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-fuchsia-600">
                            ₹{purchaseFormat === "soft"
                              ? getSoftCopyPrice("book_only", selectedBookForPurchase?.id, selectedBookForPurchase)
                              : getPhysicalPrice("book_only", selectedBookForPurchase?.id, selectedBookForPurchase)}
                          </span>
                        </div>

                        {/* Caselet Checkbox */}
                        <div
                          onClick={() => {
                            const isBookOn = selectedSoftOption === "book_only" || selectedSoftOption === "book_caselet";
                            const isCaseletOn = selectedSoftOption === "caselet" || selectedSoftOption === "book_caselet";
                            if (isCaseletOn && !isBookOn) {
                              setSelectedSoftOption("book_only");
                            } else if (isCaseletOn && isBookOn) {
                              setSelectedSoftOption("book_only");
                            } else {
                              setSelectedSoftOption(isBookOn ? "book_caselet" : "caselet");
                            }
                          }}
                          className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${selectedSoftOption === "caselet" || selectedSoftOption === "book_caselet"
                            ? 'bg-white border-fuchsia-600 shadow-sm text-slate-900'
                            : 'bg-slate-100/70 border-slate-200 text-slate-500 hover:border-slate-300'
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <input
                              type="checkbox"
                              checked={selectedSoftOption === "caselet" || selectedSoftOption === "book_caselet"}
                              readOnly
                              className="w-4 h-4 rounded text-fuchsia-600 accent-fuchsia-600 cursor-pointer"
                            />
                            <div>
                              <span className="text-xs font-bold block">Caselet</span>
                              <span className="text-[10px] text-slate-500">Business Case Studies & Exercises</span>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-fuchsia-600">
                            ₹{purchaseFormat === "soft"
                              ? getSoftCopyPrice("caselet", selectedBookForPurchase?.id, selectedBookForPurchase)
                              : getPhysicalPrice("caselet", selectedBookForPurchase?.id, selectedBookForPurchase)}
                          </span>
                        </div>
                      </>
                    ) : (
                      <label className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:border-fuchsia-500/30">
                        <input
                          type="radio"
                          name="subPlan"
                          checked={true}
                          readOnly
                          className="accent-fuchsia-600"
                        />
                        <div className="flex-1 flex justify-between text-xs font-bold text-slate-900">
                          <span>Book</span>
                          <span className="text-fuchsia-600">
                            ₹{purchaseFormat === "soft"
                              ? getSoftCopyPrice("book_only", selectedBookForPurchase?.id, selectedBookForPurchase)
                              : getPhysicalPrice("book_only", selectedBookForPurchase?.id, selectedBookForPurchase)}
                          </span>
                        </div>
                      </label>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Buttons */}
            <div className="pt-3 border-t border-slate-100 flex gap-2 shrink-0">
              <button
                onClick={() => {
                  setSelectedBookForPurchase(null);
                  setPurchaseFormat(null);
                }}
                className="flex-1 py-2.5 border border-slate-200 text-slate-600 hover:text-slate-900 rounded-xl text-xs font-bold transition-all text-center"
              >
                Cancel
              </button>
              <button
                disabled={!purchaseFormat}
                onClick={() => {
                  if (!selectedBookForPurchase) return;
                  const finalPlan = selectedSoftOption;
                  const finalPrice = purchaseFormat === "soft"
                    ? getSoftCopyPrice(finalPlan, selectedBookForPurchase.id, selectedBookForPurchase)
                    : getPhysicalPrice(finalPlan, selectedBookForPurchase.id, selectedBookForPurchase);

                  if (modalMode === "cart") {
                    handleAddToCart(selectedBookForPurchase, purchaseFormat || "physical", finalPlan, finalPrice);
                    setSelectedBookForPurchase(null);
                    setPurchaseFormat(null);
                  } else {
                    handleProceedToBuy(selectedBookForPurchase, purchaseFormat || "physical", finalPlan);
                    setSelectedBookForPurchase(null);
                    setPurchaseFormat(null);
                  }
                }}
                className="flex-grow py-2.5 bg-fuchsia-600 hover:bg-fuchsia-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-lg transition-all text-center"
              >
                {modalMode === "cart" ? "Add to Cart" : "Proceed to Checkout"}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Rental Plan Selector Modal */}
      <RentalPlanSelector
        isOpen={isRentalModalOpen}
        onClose={() => setIsRentalModalOpen(false)}
        book={selectedBookForRental}
        onSelectPlan={(plan, action) => {
          if (selectedBookForRental) {
            handleAddRentalToCart(selectedBookForRental, plan, action);
          }
        }}
      />

      {/* Login / Sign Up Required Modal */}
      {showLoginPromptModal && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E2E8F0] rounded-3xl w-full max-w-md shadow-2xl p-6 relative animate-scaleIn text-center space-y-5">
            <div className="w-16 h-16 bg-fuchsia-50 rounded-full flex items-center justify-center mx-auto text-fuchsia-600 border border-fuchsia-100 shadow-sm">
              <User size={30} />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-[#0F172A]">Log In or Sign Up Required</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                To purchase academic textbooks or digital editions and automatically save them to your account, please log in or sign up first.
              </p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-left space-y-1.5 text-xs text-slate-700">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                <span>Instant Bookshelf Synchronization</span>
              </div>
              <p className="text-[11px] text-slate-500 pl-5">
                Purchased books and active rentals will be immediately accessible in your personal student reader dashboard.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <button
                onClick={() => {
                  setShowLoginPromptModal(false);
                  const queryStr = pendingBuyBook
                    ? `redirect=checkout&bookId=${pendingBuyBook.book.id}&format=${pendingBuyBook.format}&plan=${pendingBuyBook.plan}`
                    : `redirect=checkout`;
                  router.push(`/textbooks/portal/login?${queryStr}`);
                }}
                className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-extrabold text-xs py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <User size={14} />
                <span>Log In / Sign Up to Continue</span>
              </button>
              <button
                onClick={() => {
                  setShowLoginPromptModal(false);
                  setPendingBuyBook(null);
                }}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2.5 rounded-xl transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
