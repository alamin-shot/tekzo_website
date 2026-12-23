import dynamic from "next/dynamic";

// framer-motion + the modal UI only ship once the user actually opens it,
// instead of bloating every listing page's initial JS bundle.
export const CartModal = dynamic(() => import("@/Components/ReuseableComponent/CartModal"), { ssr: false });
