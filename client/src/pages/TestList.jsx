import { Link } from 'react-router-dom';

const TestList = () => {
    const tests = [
        {
            id: 'PHQ-9',
            name: 'PHQ-9 (Depression)',
            description: 'Patient Health Questionnaire-9 is a multipurpose instrument for screening, diagnosing, monitoring and measuring the severity of depression.',
        },
        {
            id: 'GAD-7',
            name: 'GAD-7 (Anxiety)',
            description: 'Generalized Anxiety Disorder-7 is a self-reported questionnaire for screening and severity measuring of generalized anxiety disorder.',
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Self-Assessment Tests</h1>
                <div className="grid gap-6">
                    {tests.map((test) => (
                        <div key={test.id} className="bg-white shadow rounded-lg p-6 hover:shadow-md transition-shadow">
                            <h2 className="text-xl font-semibold text-gray-800">{test.name}</h2>
                            <p className="text-gray-600 mt-2">{test.description}</p>
                            <div className="mt-4">
                                <Link
                                    to={`/tests/${test.id}`}
                                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
                                >
                                    Take Test
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-6 text-center">
                    <Link to="/dashboard" className="text-indigo-600 hover:text-indigo-500">Back to Dashboard</Link>
                </div>
            </div>
        </div>
    );
};

export default TestList;
