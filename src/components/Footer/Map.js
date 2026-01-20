"use client"

import dynamic from 'next/dynamic';

// Dynamically import the map component with no SSR
const MapWithNoSSR = dynamic(
    () => import('./MapComponent'),
    {
        ssr: false,
        loading: ({ variant }) => {
            const mapClasses = variant === 'horizontal'
                ? "w-full h-[400px]"
                : variant === 'full-height'
                    ? "w-full h-full"
                    : "w-[336px] lg:w-[420px] h-[250px] md:h-[620px] mx-4 md:mx-0";

            return (
                <div className={mapClasses}>
                    Loading Map...
                </div>
            );
        }
    }
);

const Map = (props) => {
    return <MapWithNoSSR {...props} />;
};

export default Map;