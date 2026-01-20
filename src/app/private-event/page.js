// app/private-event/page.js
"use client"

import {useEffect, useState} from 'react';
import { useRouter } from 'next/navigation';
import PrivateEvents from '../../components/private events/PrivateEvents';

export default function PrivateEventPage() {
    const [shouldShowModal, setShouldShowModal] = useState(true);

    return <PrivateEvents showModalByDefault={shouldShowModal} />;
}