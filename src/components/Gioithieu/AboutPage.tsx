import React from 'react';
import { VpaStats } from './VpaStats';
import { AboutIntro } from './AboutIntro';
import { PolicySections } from './PolicySections';
import { MapPin } from 'lucide-react'; 

export const AboutPage: React.FC = () => {
    return (
        <div className="bg-white min-h-[70vh] pb-16">
            <div className="container mx-auto px-4">
                                
                <AboutIntro />
                
                <VpaStats />
                
                <PolicySections />
                
            </div>
        </div>
    );
};