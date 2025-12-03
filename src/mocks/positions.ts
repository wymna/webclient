export interface Position {
    id: string;
    projectId: string;
    name: string;
    description: string;
    jobTitle: string;
    level: string;
    hc: number;
    hiringManager: string;
    pendingOffer: number;
    hired: number;
    submissions: number;
    initialScreen: number;
    firstRound: number;
    secondRound: number;
}

export const mockPositions: Position[] = [
    {
        id: 'pos-1',
        projectId: '1',
        name: 'CXP Azure Full stack',
        description: 'APAC -Hyderabad India -custom Plan for Data Engineer Lead',
        jobTitle: 'Software design eginer 3',
        level: 'Nelson',
        hc: 2,
        hiringManager: 'Sarah Johnson',
        pendingOffer: 3,
        hired: 1,
        submissions: 9,
        initialScreen: 2,
        firstRound: 2,
        secondRound: 1,
    },
    {
        id: 'pos-2',
        projectId: '1',
        name: 'Position 2',
        description: 'APAC -Hyderabad India -custom Plan for Data Engineer Lead',
        jobTitle: 'Software design eginer 3',
        level: 'Nelson',
        hc: 2,
        hiringManager: 'Sarah Johnson',
        pendingOffer: 7,
        hired: 10,
        submissions: 5,
        initialScreen: 2,
        firstRound: 2,
        secondRound: 1,
    },
    {
        id: 'pos-3',
        projectId: '1',
        name: 'Backend Developer',
        description: 'APAC -Hyderabad India -custom Plan for Backend Engineer',
        jobTitle: 'Software Engineer 2',
        level: 'Mid',
        hc: 3,
        hiringManager: 'Sarah Johnson',
        pendingOffer: 2,
        hired: 1,
        submissions: 12,
        initialScreen: 5,
        firstRound: 3,
        secondRound: 2,
    },
    {
        id: 'pos-4',
        projectId: '6',
        name: 'Cloud Architect',
        description: 'Azure Cloud Platform - Senior Architect Role',
        jobTitle: 'Cloud Architect',
        level: 'Senior',
        hc: 1,
        hiringManager: 'John Smith',
        pendingOffer: 1,
        hired: 0,
        submissions: 8,
        initialScreen: 3,
        firstRound: 2,
        secondRound: 1,
    },
    {
        id: 'pos-5',
        projectId: '7',
        name: 'Migration Specialist',
        description: 'Office 365 Migration - Technical Lead',
        jobTitle: 'Migration Lead',
        level: 'Lead',
        hc: 2,
        hiringManager: 'Jane Doe',
        pendingOffer: 3,
        hired: 1,
        submissions: 15,
        initialScreen: 6,
        firstRound: 4,
        secondRound: 3,
    },
];
