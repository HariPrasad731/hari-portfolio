import portfolioImg from "../assets/images/portfolio.png";
import weatherAppImg from "../assets/images/weather-app.png";
import credCloneImg from "../assets/images/cred-clone.png";

// UNIQUE OUTSOURCED IMAGES (temporary – you can replace later)
const authImg =
  "https://blog.pixelfreestudio.com/wp-content/uploads/2024/08/multi-factor-authentication-1-1024x682.jpg";

const todoImg =
  "https://i.ytimg.com/vi/WE8aYoGK0Ec/hq720.jpg";

const qrImg =
  "https://vyaparwebsiteimages.vypcdn.in/marketing-images/images/qr-code-scanner-file-upload/infographic_steps.webp";

const playlistImg =
  "https://storage.googleapis.com/pr-newsroom-wp/1/2025/06/Stickers-new-e1749585414783-1920x733.jpeg";

export const projects = [
  {
    id: 1,
    image: portfolioImg,
    title: "Portfolio",
    type: "Frontend",
    description:
      "Developed to showcase my skills in web development, demonstrating proficiency in ReactJS, CSS, and Figma.",
  },
  {
    id: 2,
    image: weatherAppImg,
    title: "Weather App",
    type: "Full Stack",
    description:
      "Full-stack weather app using NodeJS/Express and ReactJS, delivering real-time weather data.",
  },
  {
    id: 3,
    image: credCloneImg,
    title: "Cred Clone",
    type: "Frontend",
    description:
      "Responsive CRED landing page clone using ReactJS with modular and interactive UI.",
  },
  {
    id: 4,
    image: authImg,
    title: "User Authentication System",
    type: "Full Stack",
    description:
      "Secure authentication system with login, signup, and protected routes following best security practices.",
  },
  {
    id: 5,
    image: todoImg,
    title: "Todo List",
    type: "Frontend",
    description:
      "A clean and responsive todo list application focused on productivity.",
  },
  {
    id: 6,
    image: qrImg,
    title: "QR Scanner",
    type: "Frontend",
    description:
      "QR code scanner interface built with modern UI patterns.",
  },
  {
    id: 7,
    image: playlistImg,
    title: "Playlist Generator",
    type: "Frontend",
    description:
      "Playlist generator UI inspired by modern music platforms.",
  },
];
