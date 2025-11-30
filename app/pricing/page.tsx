export default function PricingPage() {
    return (
        <div className="min-h-screen p-8 bg-gray-50">
            <h1 className="text-4xl font-bold text-primary text-center mb-8">Pricing Plans</h1>
            <div className="flex justify-center gap-6 flex-wrap">
                {[
                    { name: "Basic", price: "$9/mo", features: ["Track 10 trades", "Email support"] },
                    { name: "Pro", price: "$29/mo", features: ["Unlimited trades", "Priority support"] },
                ].map((plan) => (
                    <div
                        key={plan.name}
                        className="bg-white p-6 rounded-xl shadow-md w-72 hover:shadow-lg transition"
                    >
                        <h2 className="text-2xl font-semibold text-primary mb-4">{plan.name}</h2>
                        <p className="text-gray-700 mb-4">{plan.price}</p>
                        <ul className="mb-6 space-y-2">
                            {plan.features.map((f) => (
                                <li key={f} className="text-gray-600">• {f}</li>
                            ))}
                        </ul>
                        <button className="w-full py-2 bg-primary text-white rounded-lg hover:bg-purple-700 transition">
                            Subscribe
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
