import { Header } from '../components/header';
import BentoGrid from '../components/hobbies/bento-grid';

export default function Hobbies() {
    return (
        <>
        <Header/>

        {/* Main content */}
        <div className="pt-4 pb-12 relative min-h-screen flex flex-col items-center justify-start">
            <BentoGrid />
        </div>
        </>
    );
}