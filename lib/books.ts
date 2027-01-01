export type Book = {
  slug: string; number: string; title: string; authors: string;
  shortTitle: string; category: string; description: string; chapters: string[];
};

export const books: Book[] = [
  {
    slug: "convex-optimization", number: "01", title: "Convex Optimization",
    shortTitle: "Convex Optimization", authors: "Stephen Boyd & Lieven Vandenberghe",
    category: "Optimization", description: "مجموعه‌ها و توابع محدب، مسائل بهینه‌سازی محدب، دوگانگی و روش‌های کمینه‌سازی.",
    chapters: ["Convex Sets", "Convex Functions", "Convex Optimization Problems", "Duality", "Statistical Estimation", "Unconstrained Minimization", "Equality Constrained Minimization"]
  },
  {
    slug: "understanding-machine-learning", number: "02", title: "Understanding Machine Learning",
    shortTitle: "Understanding ML", authors: "Shai Shalev-Shwartz & Shai Ben-David",
    category: "Learning Theory", description: "چارچوب یادگیری رسمی، تعمیم‌پذیری، ابعاد VC، پیچیدگی رادماخر و پایداری.",
    chapters: ["A Formal Learning Model", "Learning via Uniform Convergence", "Bias-Complexity Tradeoff", "VC-Dimension", "Non-uniform Learnability", "Convex Learning Problems", "Regularization and Stability", "Rademacher Complexities", "Covering Numbers"]
  },
  {
    slug: "high-dimensional-probability", number: "03", title: "High-Dimensional Probability",
    shortTitle: "High-Dimensional Probability", authors: "Roman Vershynin",
    category: "Probability", description: "احتمال در ابعاد بالا، نامساوی‌های تمرکز و فرآیندهای تصادفی.",
    chapters: ["Preliminaries on Random Variables", "Concentration of Sums of Independent Random Variables", "Random Vectors in High Dimensions", "Concentration Without Independence", "Quadratic Forms, Symmetrization, and Contraction", "Random Processes"]
  },
  {
    slug: "foundations-of-machine-learning", number: "04", title: "Foundations of Machine Learning",
    shortTitle: "Foundations of ML", authors: "Mehryar Mohri, Afshin Rostamizadeh & Ameet Talwalkar",
    category: "Learning Theory", description: "مبانی یادگیری PAC، پیچیدگی رادماخر، انتخاب مدل، رگرسیون و بهینه‌سازی.",
    chapters: ["PAC Learning Framework", "Rademacher Complexity and VC-Dimension", "Model Selection", "Regression", "Algorithmic Stability", "Convex Optimization", "Probability Review", "Concentration Inequalities"]
  },
  {
    slug: "invitation-optimal-transport", number: "05", title: "An Invitation to Optimal Transport",
    shortTitle: "An Invitation to Optimal Transport", authors: "Alessio Figalli & Federico Glaudo",
    category: "Optimal Transport", description: "مقدمه‌ای بر انتقال بهینه، فاصله‌های Wasserstein و جریان‌های گرادیانی.",
    chapters: ["Introduction", "Optimal Transport", "Wasserstein Distances and Gradient Flows"]
  },
  {
    slug: "invitation-statistics-wasserstein", number: "06", title: "An Invitation to Statistics in Wasserstein Space",
    shortTitle: "Statistics in Wasserstein Space", authors: "Victor M. Panaretos & Yoav Zemel",
    category: "Optimal Transport", description: "انتقال بهینه و ساختار فضای Wasserstein در آمار.",
    chapters: ["Optimal Transport", "The Wasserstein Space"]
  },
  {
    slug: "concentration-inequalities", number: "07", title: "Concentration Inequalities",
    shortTitle: "Concentration Inequalities", authors: "Stéphane Boucheron, Gábor Lugosi & Pascal Massart",
    category: "Probability", description: "نامساوی‌های تمرکز، روش آنتروپی و فرآیندهای تجربی.",
    chapters: ["Introduction", "Basic Inequalities", "Bounding the Variance", "The Entropy Method", "Concentration and Isoperimetry", "The Transportation Method", "Variance of Suprema of Empirical Processes", "Exponential Inequalities for Empirical Processes", "Expected Value of Suprema of Empirical Processes", "Entropies", "Moment Inequalities"]
  },
  {
    slug: "convex-optimization-algorithms", number: "08", title: "Convex Optimization Algorithms",
    shortTitle: "Convex Optimization Algorithms", authors: "Dimitri P. Bertsekas",
    category: "Optimization", description: "مدل‌های بهینه‌سازی محدب، الگوریتم‌های بهینه‌سازی و روش‌های زیرگرادیان.",
    chapters: ["Convex Optimization Models: An Overview", "Optimization Algorithms: An Overview", "Subgradient Methods"]
  }
];

export function getBook(slug: string) {
  return books.find((book) => book.slug === slug);
}
