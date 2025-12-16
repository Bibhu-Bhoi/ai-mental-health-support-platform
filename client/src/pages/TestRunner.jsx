import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const questions = {
    'PHQ-9': [
        "Little interest or pleasure in doing things",
        "Feeling down, depressed, or hopeless",
        "Trouble falling or staying asleep, or sleeping too much",
        "Feeling tired or having little energy",
        "Poor appetite or overeating",
        "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
        "Trouble concentrating on things, such as reading the newspaper or watching television",
        "Moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
        "Thoughts that you would be better off dead or of hurting yourself in some way"
    ],
    'GAD-7': [
        "Feeling nervous, anxious, or on edge",
        "Not being able to stop or control worrying",
        "Worrying too much about different things",
        "Trouble relaxing",
        "Being so restless that it is hard to sit still",
        "Becoming easily annoyed or irritable",
        "Feeling afraid as if something awful might happen"
    ]
};

const TestRunner = () => {
    const { testId } = useParams();
    const navigate = useNavigate();
    const [answers, setAnswers] = useState({});
    const [result, setResult] = useState(null);

    const currentQuestions = questions[testId];

    if (!currentQuestions) {
        return <div>Test not found</div>;
    }

    const handleOptionChange = (questionIndex, value) => {
        setAnswers({ ...answers, [questionIndex]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };

            const res = await axios.post('http://localhost:5000/api/tests', {
                testType: testId,
                answers: Object.keys(answers).map(key => ({ questionId: parseInt(key), answerValue: answers[key] }))
            }, config);

            // Use result from backend
            setResult({
                score: res.data.data.score,
                severity: res.data.data.severity
            });
        } catch (err) {
            console.error(err);
            alert('Failed to save result');
        }
    };

    if (result) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
                <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
                    <h2 className="text-2xl font-bold mb-4">Your Result</h2>
                    <div className="text-4xl font-extrabold text-indigo-600 mb-2">{result.score}</div>
                    <div className="text-xl font-medium text-gray-700 mb-6">{result.severity} Depression/Anxiety</div>
                    <p className="text-gray-500 mb-6">Your results have been saved to your profile.</p>
                    <Link to="/dashboard" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Back to Dashboard</Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto bg-white shadow rounded-lg p-8">
                <h1 className="text-2xl font-bold mb-6 text-center">{testId} Assessment</h1>
                <p className="mb-6 text-gray-600 text-sm">Over the last 2 weeks, how often have you been bothered by any of the following problems?</p>
                <form onSubmit={handleSubmit}>
                    {currentQuestions.map((q, idx) => (
                        <div key={idx} className="mb-6 border-b pb-4 last:border-0">
                            <p className="font-medium text-gray-800 mb-3">{idx + 1}. {q}</p>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {[
                                    { val: 0, label: "Not at all" },
                                    { val: 1, label: "Several days" },
                                    { val: 2, label: "More than half the days" },
                                    { val: 3, label: "Nearly every day" }
                                ].map((opt) => (
                                    <label key={opt.val} className={`flex flex-col items-center justify-center p-2 border rounded cursor-pointer hover:bg-gray-50 ${answers[idx] === opt.val ? 'bg-indigo-50 border-indigo-500 ring-1 ring-indigo-500' : 'border-gray-200'}`}>
                                        <input
                                            type="radio"
                                            name={`q-${idx}`}
                                            value={opt.val}
                                            onChange={() => handleOptionChange(idx, opt.val)}
                                            className="sr-only"
                                            required
                                        />
                                        <span className="text-sm text-center">{opt.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                    <div className="mt-8 flex justify-end">
                        <Link to="/tests" className="mr-4 px-4 py-2 text-gray-600 hover:text-gray-900">Cancel</Link>
                        <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TestRunner;
