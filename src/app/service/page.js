export default function Service() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold mb-6">Services</h1>

      <div className="text-lg text-gray-700 space-y-4">

        <p>
          <b>SilverLines</b> is focused on providing clients with the best
          communication solutions in the most efficient way possible.
        </p>

        <p>
          Our team of experts is highly skilled in delivering communication
          solutions in the following areas:
        </p>

      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

        <div className="p-6 bg-white shadow-md rounded-lg hover:shadow-xl transition duration-300">
          <div className="text-3xl mb-3">🌐</div>
          <h3 className="text-xl font-semibold mb-2">PHP Web Solutions</h3>
          <p className="text-gray-600 text-sm">
            Custom PHP based web applications for business automation.
          </p>
        </div>

        <div className="p-6 bg-white shadow-md rounded-lg hover:shadow-xl transition duration-300">
          <div className="text-3xl mb-3">💻</div>
          <h3 className="text-xl font-semibold mb-2">Desktop Solutions</h3>
          <p className="text-gray-600 text-sm">
            Desktop applications integrated with web technologies.
          </p>
        </div>

        <div className="p-6 bg-white shadow-md rounded-lg hover:shadow-xl transition duration-300">
          <div className="text-3xl mb-3">📱</div>
          <h3 className="text-xl font-semibold mb-2">Mobile Solutions</h3>
          <p className="text-gray-600 text-sm">
            Android and mobile-based communication applications.
          </p>
        </div>

        <div className="p-6 bg-white shadow-md rounded-lg hover:shadow-xl transition duration-300">
          <div className="text-3xl mb-3">⚡</div>
          <h3 className="text-xl font-semibold mb-2">MERN Stack Apps</h3>
          <p className="text-gray-600 text-sm">
            Modern web applications using MongoDB, Express, React, and Node.js.
          </p>
        </div>

      </div>

      {/* Bottom Description */}
      <div className="mt-10 text-lg text-gray-700 space-y-4">

        <p>
          Currently there are three major platforms that help businesses achieve
          faster and better communication. SilverLines provides solutions for
          all these environments so that clients always have the best technology
          for their needs.
        </p>

        <p>
          These platforms can also be easily integrated together to create
          complete <b>Enterprise Level Solutions</b>.
        </p>

      </div>

    </div>
  );
}
