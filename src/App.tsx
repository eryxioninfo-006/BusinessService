import "./App.css";
import { LazyMotion, MotionConfig } from "framer-motion";
import EryxionWebsite from "./components/ErixiyonWebsite";

const loadAnimationFeatures = () => import("./animationFeatures").then(module => module.default);

export default function App() {
  return <LazyMotion features={loadAnimationFeatures} strict><MotionConfig reducedMotion="user"><EryxionWebsite /></MotionConfig></LazyMotion>;
}
