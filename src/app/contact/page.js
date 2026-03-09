export default function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">

      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-lime-500 text-white rounded-xl p-6 shadow-lg">
        <h1 className="text-3xl font-bold">Contact</h1>
        <p className="text-sm mt-1 opacity-90">
          Let's build better communication solutions together.
        </p>
      </div>

      {/* Contact Card */}
      <div className="bg-gray-100 mt-8 p-8 rounded-lg shadow-md">

        <h2 className="text-xl font-semibold text-green-700 mb-4">
          SilverLines
        </h2>

        {/* Address */}
        <div className="mb-6">
          <p className="font-semibold text-gray-800">Address :</p>
          <p className="text-gray-700 leading-relaxed">
            111, Toral Complex <br />
            Near Galaxy Hotel <br />
            Opp. Shashtri Maidan <br />
            Jawahar Road <br />
            Rajkot, Gujarat, India
          </p>
        </div>

        {/* Email */}
        <div className="mb-4">
          <p className="font-semibold text-gray-800">E-mail :</p>
          <p className="text-gray-700">info@silverlines.in</p>
        </div>

        {/* Phone */}
        <div>
          <p className="font-semibold text-gray-800">Phone :</p>
          <p className="text-gray-700">+91 97232 72282</p>
        </div>

      </div>

      {/* Creative Lines */}
      <div className="mt-10 text-center text-gray-600 space-y-2">
        <p className="italic">
          "Connecting ideas with technology."
        </p>
        <p className="italic">
          "Building smarter communication solutions for modern businesses."
        </p>
        <p className="italic">
          "Your success begins with better connectivity."
        </p>
      </div>

    </div>
  );
}
