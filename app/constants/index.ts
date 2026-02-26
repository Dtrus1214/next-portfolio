export const navLinks = [
	{
		id: "about",
		title: "About",
	},
	{
		id: "work",
		title: "Work",
	},
	{
		id: "contact",
		title: "Contact",
	},
];

const services = [
	{
		title: "Full-stack Developer",
		icon: "/backend.webp",
	},
	{
		title: "Frontend Developer",
		icon: "/web.webp",
	},
	{
		title: "App Developer",
		icon: "/mobile.webp",
	},
	{
		title: "Software Engineer",
		icon: "/creator.webp",
	},
];

const technologies = [
	{
		name: "HTML 5",
		icon: "/tech/html.webp",
	},
	{
		name: "CSS 3",
		icon: "/tech/css.webp",
	},
	{
		name: "JavaScript",
		icon: "/tech/javascript.webp",
	},
	{
		name: "TypeScript",
		icon: "/tech/typescript.webp",
	},
	{
		name: "React JS",
		icon: "/tech/reactjs.webp",
	},
	{
		name: "Next.JS",
		icon: "/tech/nextjs.svg",
	},
	{
		name: "Vue JS",
		icon: "/tech/vue.svg",
	},
	{
		name: "PHP",
		icon: "/tech/php.svg",
	},
	{
		name: "Node JS",
		icon: "/tech/node.svg",
	},
	{
		name: "Redux Toolkit",
		icon: "/tech/redux.webp",
	},
	{
		name: "Tailwind CSS",
		icon: "/tech/tailwind.webp",
	},
	{
		name: "Three JS",
		icon: "/tech/threejs.webp",
	},
	{
		name: "git",
		icon: "/tech/git.webp",
	},
	{
		name: "AWS",
		icon: "/tech/aws.svg",
	},
];

const experiences = [
	{
		title: "Senior Fullstack Developer",
		company_name: "BlueRock Technologies",
		icon: "/company/logo.png",
		iconBg: "#8cb1ca",
		date: "2023 -  Present",
		points: [
			"Spearheaded the design, development, and deployment of web applications for diverse client industries, including e-commerce, healthcare, and fintech, utilizing React, Vue.js, Angular, TypeScript, Node.js, and PostgreSQL.",
			"Architected scalable frontend systems with Next.js and Material UI, optimizing application performance, SEO, and accessibility across multiple platforms.",
			"Developed backend services using Express.js and Node.js, including building RESTful APIs, implementing authentication systems (OAuth2, JWT), and integrating with third-party services such as Stripe and AWS.",
		],
	},
	{
		title: "Fullstack Developer",
		company_name: "NovaLayer Systems",
		icon: "/company/logo.png",
		iconBg: "#8cb1ca",
		date: "2020 - 2022",
		points: [
			"Led the end-to-end development of custom SaaS platforms for logistics and fintech clients using React, Next.js, Node.js, TypeScript, and PostgreSQL.",
			"Designed and implemented scalable backend REST APIs using Express.js, integrating third party services like Twilio, AWS S3, and Stripe.",
			" Collaborated with cross-functional teams (designers, PMs, DevOps) in fully remote Agile environments, delivering features on time and within budget across 2-week sprints."
		],
	},
	{
		title: "Frontend Developer",
		company_name: "Clearwave Digital",
		icon: "/company/logo.png",
		iconBg: "#8cb1ca",
		date: "2017 - 2019",
		points: [
			"Designed and developed responsive web applications using React, JavaScript, and TypeScript, focusing on dynamic dashboards for e-commerce and healthcare clients.",
			"Built reusable and modular UI components following Atomic Design principles, improving development speed and consistency across multiple projects.",
			"Collaborated closely with UI/UX designers to implement pixel-perfect, mobile-first layouts using Sass, Tailwind CSS, and Material-UI.",
		],
	},
];

const testimonials = [
	{
		id: 1,
		testimonial:
			"Daniel quickly understood our complex logistics workflows and turned them into a scalable, intuitive dashboard. His attention to performance and detail helped reduce support tickets by over 30% post-launch.",
		name: "Elena M.",
	},
	{
		id: 2,
		testimonial:
			"We needed a secure, HIPAA-compliant platform built fast — Daniel not only delivered, but exceeded expectations with automated testing, performance optimizations, and a clean UI.",
		name: "Tom W.",
	},
	{
		id: 3,
		testimonial:
			"Daniel brought our Web3 vision to life. He handled smart contract integration, wallet auth, and front-end with ease. We had a working prototype in under 3 weeks!",
		name: "Alex D",
	},
	{
		id: 4,
		testimonial:
			"Daniel was instrumental in building our multi-tenant SaaS dashboard. He architected the backend API, built a blazing-fast frontend, and set up our CI/CD pipeline on AWS — all while mentoring our junior devs.",
		name: "Marta K",
		image: "/socialmedia/portfolio.svg",
	},
	{
		id: 5,
		testimonial:
			"His eye for design and performance was a game-changer for our storefront. Daniel's components were reusable, fast, and pixel-perfect. Our bounce rate dropped noticeably after launch.",
		name: "Chris R.",
		image: "/tech/github.webp",
	},
];


const projects :{
	name: string;
	description: string;
	tags: {
		name: string;
		color: string;
	}[];
	image: string;
	source_code_link?: string;
	deploy_link?: string;
	platform: "Netlify" | "Vercel" | "Figma" | "Wordpress" | "Web"
}[] = [
	
	{
		name: "DeFi Liquidus Platform",
		description:
			"Developed Liquidus Platform in React JS, implemented Wallet Connect and DeFi features like Stake, Swap and Farm.",
		tags: [
			{
				name: "React JS",
				color: "blue-text-gradient",
			},
			{
				name: "Tailwind",
				color: "green-text-gradient",
			},
			{
				name: "Web 3",
				color: "orange-text-gradient",
			},
		],
		image: "/projectimg/liquidus.png",
		platform: "Web",
		deploy_link: "https://app.liquidus.finance/",
	},
	{
		name: "Metric Space AI",
		description:
			"Built web-based user interface in Next JS and implemented AI features like ChatGPT that communicate with the Octopus Server. ",
		tags: [
			{
				name: "Next JS",
				color: "blue-text-gradient",
			},
			{
				name: "Tailwind",
				color: "green-text-gradient",
			},
			{
				name: "AI",
				color: "orange-text-gradient",
			},
		],
		image: "/projectimg/octopus.png",
		platform: "Web",
		deploy_link: "https://www.metric-space.ai/",
	},
	{
		name: "NFT Marketplace",
		description:
			"Participated in building a decentralized NFT marketplace using React, Next.js, and Web 3. Integrated smart contracts for minting and trading NFTs.",
		tags: [
			{
				name: "Next JS",
				color: "blue-text-gradient",
			},
			{
				name: "Web 3",
				color: "green-text-gradient",
			},
			{
				name: "Material UI",
				color: "orange-text-gradient",
			},
		],
		image: "/projectimg/nft-marketplace.png",
		platform: "Web",
		deploy_link: undefined,
	},
	{
		name: "Sports Betting Platform",
		description:
			"Collaborated with a skilled team to design and implement the platform’s core functionalities, ensuring a robust and scalable architecture.",
		tags: [
			{
				name: "Next",
				color: "red-text-gradient",
			},
			{
				name: "Web 3",
				color: "orange-text-gradient",
			},
			{
				name: "Tailwind",
				color: "blue-text-gradient",
			},
		],
		image: "/projectimg/betero.png",
		platform: "Web",
		deploy_link: "https://betero.io/",
	},
	{
		name: "E-Commerce Websites",
		description:
			"Participated in building e-commerce system as a Full-stack developer. Integrated reliable payment gateways like Stripe or PayPal and robust security measures such as SSL encryption and PCI compliance to protect sensitive customer data.",
		tags: [
			{
				name: "React",
				color: "green-text-gradient",
			},
			{
				name: "Node",
				color: "blue-text-gradient",
			},
			{
				name: "E-commerce platforms",
				color: "pink-text-gradient",
			},
		],
		image: "/projectimg/ecommerce.png",
		platform: "Web",
		deploy_link: "https://wonder-theme-fashion.myshopify.com/",
	},
	{
		name: "CMS Platform",
		description:
			"Developed CMS portal, utilizing React.js and Node.js to create a responsive user interface and integrate APIs. This project improved content management efficiency and significantly increased user engagement.",
		tags: [
			{
				name: "React",
				color: "blue-text-gradient",
			},
			{
				name: "Material UI",
				color: "orange-text-gradient",
			},
			{
				name: "Node JS",
				color: "green-text-gradient",
			},
			{
				name: "Express",
				color: "pink-text-gradient",
			},
		],
		image: "/projectimg/mern.png",
		platform: "Web",
		deploy_link: undefined,
	},
];

export { services, technologies, experiences, testimonials, projects };
