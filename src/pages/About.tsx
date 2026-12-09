
const About = () => {
    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-md">
                <h1 className="mb-4 text-3xl font-bold">
                    About Us
                </h1>

                <p className="mb-6 text-gray-600">
                    Welcome to UserHub! This project is built with React,
                    TypeScript, Redux Toolkit and Axios.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl bg-blue-50 p-5">
                        <h2 className="text-xl font-semibold">React</h2>
                        <p className="text-gray-600">
                            Building user interfaces with components.
                        </p>
                    </div>

                    <div className="rounded-xl bg-purple-50 p-5">
                        <h2 className="text-xl font-semibold">Redux Toolkit</h2>
                        <p className="text-gray-600">
                            Managing application state.
                        </p>
                    </div>

                    <div className="rounded-xl bg-green-50 p-5">
                        <h2 className="text-xl font-semibold">Axios</h2>
                        <p className="text-gray-600">
                            Sending HTTP requests to the API.
                        </p>
                    </div>

                    <div className="rounded-xl bg-orange-50 p-5">
                        <h2 className="text-xl font-semibold">TypeScript</h2>
                        <p className="text-gray-600">
                            Adding types to JavaScript.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About
