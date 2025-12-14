import Company from '@/components/Company';
import Navbar from '@/components/Navbar';

export const metadata = {
    title: 'Company Info - Movie App',
    description: 'Company information',
};

export default function CompanyPage() {
    return (
        <>
            <Navbar />
            <Company />
        </>
    );
}
