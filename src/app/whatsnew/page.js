export default function WhatsNew() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold mb-6">New From SilverLines</h1>

      <div className="text-lg text-gray-700 space-y-4">

        <p>
          We have started new services for Food delivery in Rajkot city,
          where users can place orders for their favourite Punjabi menu.
          The order will first be confirmed from our side and the food
          will be delivered from <b>Sonal Food Parcel, Akshar Marg,
            Kalawad Road Rajkot</b>.
        </p>

        <p>
          Just visit the site{" "}
          <a
            href="https://foodway.in"
            className="text-blue-600 hover:underline"
          >
            Foodway.in
          </a>{" "}
          to place your order and the food will be delivered at your
          desired date and time.
        </p>

        <p>
          We have published the Android application for SMS lovers.
          With the help of this SMS broadcasting application users will
          be able to send unlimited SMS free of cost from the following sites.
        </p>

        <h2 className="font-semibold text-xl mt-6">Requirements</h2>

        <ul className="mt-3 space-y-2">

          <li className="flex gap-2">
            <span className="text-green-500">✔</span>
            Android 2.1 tested (may work on other Android versions).
          </li>

          <li className="flex gap-2">
            <span className="text-green-500">✔</span>
            Active GPRS connection to send SMS.
          </li>

          <li className="flex gap-2 flex-col">
            <div className="flex gap-2">
              <span className="text-green-500">✔</span>
              A user account in the following websites:
            </div>

            {/* Nested List */}
            <ul className="ml-8 mt-2 space-y-1 list-disc marker:text-blue-600">
              <li>
                <a
                  href="https://www.fullonsms.com/"
                  className="text-blue-600 hover:underline"
                  target="_blank"
                >
                  FullonSMS
                </a>
              </li>
            </ul>

          </li>
        </ul>

        <h2 className="font-semibold text-xl mt-6">Drawbacks</h2>

        <ul className="mt-3 space-y-2">

          <li className="flex gap-2">
            <span className="text-yellow-500">⚠</span>
            SMS will be delivered to Indian mobiles only.
          </li>

          <li className="flex gap-2">
            <span className="text-yellow-500">⚠</span>
            If any website stops sending SMS, it is not our responsibility.
          </li>

          <li className="flex gap-2">
            <span className="text-yellow-500">⚠</span>
            We are only pushing the SMS content to the websites.
          </li>

          <li className="flex gap-2">
            <span className="text-yellow-500">⚠</span>
            SMS will be sent with your mobile number as sender ID.
          </li>

          <li className="flex gap-2">
            <span className="text-yellow-500">⚠</span>
            This application is not for bulk SMS.
          </li>

          <li className="flex gap-2">
            <span className="text-yellow-500">⚠</span>
            For Bulk SMS solutions email us at{" "}
            <a
              href="mailto:info@silverlines.in"
              className="text-blue-600 hover:underline"
            >
              info@silverlines.in
            </a>
          </li>

        </ul>

        <h2 className="font-semibold text-xl mt-6">Download</h2>

        <p>
          Click here to{" "}
          <a href="/SMSBroadcasting.apk" download className="text-blue-600 hover:underline">
            download
          </a>{" "}
          the application.
        </p>

        <p>
          Currently we have only three websites to send SMS.
          The number of websites may increase or decrease in the future
          without prior notification.
        </p>

        <p>
          If the application is not working properly or you are facing
          any problems, please fill the feedback form or send mail to{" "}
          <a
            href="mailto:info@silverlines.in"
            className="text-blue-600 hover:underline"
          >
            info@silverlines.in
          </a>.
          We will try to provide the best solution.
        </p>

      </div>
    </div>
  );
}
