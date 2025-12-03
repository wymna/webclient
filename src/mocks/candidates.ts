export type CandidateStage =
    | 'Pending Offer'
    | 'Hired'
    | 'Submissions'
    | 'Initial Screen'
    | 'First Round'
    | 'Second Round';

export interface Candidate {
    id: string;
    positionId: string;
    name: string;
    gp1: string;
    noticePeriod: string;
    stage: CandidateStage;
}

export const mockCandidates: Candidate[] = [
    // Candidates for Position 1 (CXP Azure Full stack)
    // Pending Offer (3)
    {
        id: 'c-1',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Pending Offer',
    },
    {
        id: 'c-2',
        positionId: 'pos-1',
        name: 'Emily Wang',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Pending Offer',
    },
    {
        id: 'c-3',
        positionId: 'pos-1',
        name: 'Michael Liu',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Pending Offer',
    },
    // Hired (1)
    {
        id: 'c-4',
        positionId: 'pos-1',
        name: 'Sarah Zhang',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Hired',
    },
    // Submissions (9)
    {
        id: 'c-5',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Submissions',
    },
    {
        id: 'c-6',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Submissions',
    },
    {
        id: 'c-7',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Submissions',
    },
    {
        id: 'c-8',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Submissions',
    },
    {
        id: 'c-9',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Submissions',
    },
    {
        id: 'c-10',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Submissions',
    },
    {
        id: 'c-11',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Submissions',
    },
    {
        id: 'c-12',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Submissions',
    },
    {
        id: 'c-13',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Submissions',
    },
    // Initial Screen (2)
    {
        id: 'c-14',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Initial Screen',
    },
    {
        id: 'c-15',
        positionId: 'pos-1',
        name: 'David Lee',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Initial Screen',
    },
    // First Round (2)
    {
        id: 'c-16',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'First Round',
    },
    {
        id: 'c-17',
        positionId: 'pos-1',
        name: 'Lisa Kim',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'First Round',
    },
    // Second Round (1)
    {
        id: 'c-18',
        positionId: 'pos-1',
        name: 'Jason Chen',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Second Round',
    },

    // Candidates for Position 2
    {
        id: 'c-19',
        positionId: 'pos-2',
        name: 'Tom Anderson',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Pending Offer',
    },
    {
        id: 'c-20',
        positionId: 'pos-2',
        name: 'Anna Martinez',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Hired',
    },
    {
        id: 'c-21',
        positionId: 'pos-2',
        name: 'Chris Taylor',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Submissions',
    },
    {
        id: 'c-22',
        positionId: 'pos-2',
        name: 'Jessica Brown',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Initial Screen',
    },
    {
        id: 'c-23',
        positionId: 'pos-2',
        name: 'Kevin Wilson',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'First Round',
    },

    // Candidates for Position 3
    {
        id: 'c-24',
        positionId: 'pos-3',
        name: 'Rachel Green',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Pending Offer',
    },
    {
        id: 'c-25',
        positionId: 'pos-3',
        name: 'Monica Geller',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Hired',
    },
    {
        id: 'c-26',
        positionId: 'pos-3',
        name: 'Ross Geller',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Submissions',
    },
    {
        id: 'c-27',
        positionId: 'pos-3',
        name: 'Chandler Bing',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Initial Screen',
    },
    {
        id: 'c-28',
        positionId: 'pos-3',
        name: 'Joey Tribbiani',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'First Round',
    },
    {
        id: 'c-29',
        positionId: 'pos-3',
        name: 'Phoebe Buffay',
        gp1: 'GP1%',
        noticePeriod: 'Notice Period',
        stage: 'Second Round',
    },
];
