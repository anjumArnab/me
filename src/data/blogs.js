// Single source of truth for the Blog section.
// Articles are mirrored in full from Medium (anjumarnab050) — content lives here,
// rendered as blocks: lede | h2 | h3 | p | list | code | quote.
// Inline text supports **bold**, `code`, and [label](url).
// Newest article first.

export const mediumProfile = 'https://medium.com/@anjumarnab050'

export const blogs = [
  {
    slug: 'how-push-notifications-actually-work',
    title: 'How Push Notifications Actually Work: From Your Backend to an Android or iOS Device',
    subtitle:
      'When we implement push notifications in Flutter, we usually integrate a package such as `firebase_messaging`, retrieve an FCM token, send that token to our backend, and wait for notifications.',
    tags: ['Flutter', 'Firebase', 'Push Notifications'],
    excerpt:
      'A remote push notification travels from your backend through FCM and APNs to the operating system, which displays it even when your app is not running. The full delivery lifecycle, from device registration and OAuth authentication to Android\u2019s shared connection and iOS\u2019s apsd daemon.',
    repo: null,
    url: 'https://medium.com/@anjumarnab050/how-push-notifications-actually-work-from-your-backend-to-an-android-or-ios-device-6448536e0fe9',
    content: [
      { type: 'p', text: 'But have you ever wondered what happens after your backend sends a notification?' },
      { type: 'p', text: 'How does Firebase Cloud Messaging (FCM) communicate with a device? Does the mobile application maintain a WebSocket connection with Firebase? If the application is terminated, how does the device receive the notification? And how does the operating system display a notification even when the application process is not running?' },
      { type: 'p', text: 'To understand push notifications properly, we need to look beyond the Flutter package and understand the communication architecture between the backend, push notification services, and the mobile operating system.' },
      { type: 'p', text: 'In this article, we will explore the complete lifecycle of a remote push notification, with particular attention to how the backend sends messages and how those messages reach Android and iOS devices.' },

      { type: 'h2', text: 'Understanding the Push Notification Architecture' },
      { type: 'p', text: 'A typical push notification system consists of three major components:' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Application Backend:** Responsible for deciding when a notification should be sent and creating the message.',
          '**Push Notification Service:** Responsible for accepting the message and routing it to the appropriate platform.',
          '**Mobile Operating System:** Responsible for maintaining system-level connectivity, receiving the message, and displaying the notification or delivering it to the application.',
        ],
      },
      { type: 'p', text: 'For Flutter applications, Firebase Cloud Messaging is commonly used as the push notification service.' },
      { type: 'p', text: 'The architecture looks like this:' },
      {
        type: 'code',
        lang: 'text',
        code: `                 APPLICATION BACKEND
                          |
                          |
                    HTTPS Request
                          |
                          v
                 Firebase Cloud Messaging
                          |
                 +--------+--------+
                 |                 |
                 v                 v
           Android Transport     APNs
                 |                 |
                 v                 v
           Android Device      iOS Device
                 |                 |
                 v                 v
           Google Play         iOS System
              Services          Services
                 |                 |
                 v                 v
            FCM SDK / OS      Notification System
                 |                 |
                 v                 v
           Notification       Notification
              Display            Display`,
      },
      { type: 'p', text: 'The important thing to understand is that the application backend does not directly communicate with the mobile application.' },
      { type: 'p', text: 'Instead, it communicates with a push notification service, which is responsible for delivering the message through the platform-specific infrastructure.' },
      { type: 'p', text: 'Firebase describes this architecture using three main layers: the trusted server environment, the FCM backend, and the platform-level transport layer. The FCM SDK on the device then handles messages according to the application\u2019s state and platform behavior.' },

      { type: 'h2', text: 'Device Registration: How Does the Backend Know Where to Send a Notification?' },
      { type: 'p', text: 'Before a backend can send a notification to a particular device, it needs an identifier for that application installation.' },
      { type: 'p', text: 'This identifier is called the **FCM registration token**.' },
      { type: 'p', text: 'When we integrate Firebase Messaging into a Flutter application, the Firebase SDK communicates with Firebase services and obtains a registration token for the application instance.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `final FirebaseMessaging messaging = FirebaseMessaging.instance;
final String? token = await messaging.getToken();
debugPrint('FCM Token: $token');`,
      },
      { type: 'p', text: 'The returned token identifies an application instance that can receive messages through FCM.' },
      { type: 'p', text: 'We generally send this token to our backend:' },
      {
        type: 'code',
        lang: 'text',
        code: `Flutter Application
       |
       | Get FCM Token
       |
       v
   FCM Token
       |
       | HTTPS Request
       |
       v
   Application Backend
       |
       v
   Store Token in Database`,
      },
      { type: 'p', text: 'The backend can associate the token with a particular user.' },
      { type: 'h3', text: 'Is the FCM token a network connection?' },
      { type: 'p', text: 'No. This is an important distinction. An FCM registration token is an identifier, not a socket connection. It tells FCM which application instance should receive a message. It doesn\u2019t represent a continuously open connection between the app and Firebase.' },
      { type: 'p', text: 'The platform\u2019s messaging infrastructure manages the actual network connection used to deliver messages.' },
      { type: 'p', text: 'Also, FCM tokens can change. For example, reinstalling the application or certain Firebase installation lifecycle events can result in a new token. Therefore, the application should listen for token changes and synchronize the latest token with its backend.' },
      {
        type: 'code',
        lang: 'dart',
        code: `FirebaseMessaging.instance.onTokenRefresh.listen((newToken) {
  // Send the updated token to your backend.
});`,
      },
      { type: 'p', text: 'One more platform-specific detail: iOS has a native APNs device token, while Firebase can provide an FCM registration token to the Flutter application. When using FCM on iOS, Firebase handles the APNs integration behind the scenes.' },

      { type: 'h2', text: 'How Does the Backend Send a Push Notification?' },
      { type: 'p', text: 'Suppose a user places an order in an e-commerce application. The backend processes the order and wants to send a notification:' },
      {
        type: 'code',
        lang: 'text',
        code: `Title: Order Confirmed
Body: Your order has been placed successfully.`,
      },
      { type: 'p', text: 'The backend needs to communicate with Firebase Cloud Messaging.' },
      { type: 'p', text: 'Firebase provides the **FCM HTTP v1 API** for this purpose.' },
      { type: 'p', text: 'The endpoint is:' },
      {
        type: 'code',
        lang: 'http',
        code: `POST https://fcm.googleapis.com/v1/projects/{PROJECT_ID}/messages:send`,
      },
      { type: 'p', text: 'This is an HTTPS endpoint.' },
      { type: 'p', text: 'Notice that the backend communicates with FCM using a normal HTTP request. It does not need to establish a persistent connection with the mobile device.' },
      { type: 'p', text: 'However, before sending the request, the backend must authenticate itself.' },
      { type: 'h3', text: 'Backend Authentication' },
      { type: 'p', text: 'Firebase does not allow arbitrary servers to send notifications to application instances. The backend must prove that it has permission to send messages through the Firebase project. For this purpose, **FCM HTTP v1** uses **OAuth 2.0** authentication.' },
      { type: 'p', text: 'A typical authentication flow looks like this:' },
      {
        type: 'code',
        lang: 'text',
        code: `Backend Server
      |
      | Service Account Credentials
      |
      v
Google Authentication Service
      |
      | OAuth 2.0 Access Token
      |
      v
Backend Server
      |
      | Authorization: Bearer ACCESS_TOKEN
      |
      v
FCM HTTP v1 API`,
      },
      { type: 'p', text: 'The backend uses a Google Cloud service account to obtain an **OAuth 2.0** access token. The access token grants permission to call the Firebase Cloud Messaging API.' },
      { type: 'p', text: 'For FCM, the required OAuth scope is:' },
      {
        type: 'code',
        lang: 'text',
        code: `https://www.googleapis.com/auth/firebase.messaging`,
      },
      { type: 'p', text: 'The backend then includes the access token in the HTTP request header:' },
      {
        type: 'code',
        lang: 'http',
        code: `Authorization: Bearer ACCESS_TOKEN
Content-Type: application/json`,
      },
      { type: 'p', text: 'The access token is short-lived, so the backend must obtain a new one when the current token expires.' },
      { type: 'p', text: '**Important:** The service account private key must never be included in the Flutter application. It belongs exclusively in a trusted backend environment. Firebase Admin SDK simplifies this entire process. It handles credential discovery, OAuth token generation, and API communication.' },
      { type: 'h3', text: 'Sending a Message Using FCM HTTP v1' },
      { type: 'p', text: 'Let\u2019s look at the actual HTTP request.' },
      {
        type: 'code',
        lang: 'http',
        code: `POST https://fcm.googleapis.com/v1/projects/my-project/messages:send`,
      },
      { type: 'p', text: 'Request body:' },
      {
        type: 'code',
        lang: 'json',
        code: `{
  "message": {
    "token": "FCM_REGISTRATION_TOKEN",
    "notification": {
      "title": "Order Confirmed",
      "body": "Your order has been placed successfully."
    }
  }
}`,
      },
      { type: 'p', text: 'Let\u2019s understand the important fields.' },
      {
        type: 'list',
        items: [
          '`message`: Contains the notification configuration.',
          '`token`: Identifies the target application instance.',
          '`notification`: Contains the title and body that can be displayed as a notification.',
        ],
      },
      { type: 'p', text: 'The backend sends this request over HTTPS to Google\u2019s FCM infrastructure. At this point, the backend is communicating with Firebase, not directly with the Android or iOS device.' },
      { type: 'h3', text: 'What Happens When FCM Accepts the Request?' },
      { type: 'p', text: 'When the request is valid and accepted, FCM returns a response containing a message resource name. For example:' },
      {
        type: 'code',
        lang: 'json',
        code: `{
  "name": "projects/my-project/messages/0:123456789"
}`,
      },
      { type: 'p', text: 'This response indicates that FCM accepted the message for sending.' },
      { type: 'p', text: 'It does not mean:' },
      {
        type: 'list',
        items: ['The device has received the message.', 'The operating system has displayed the notification.'],
      },
      { type: 'p', text: 'These are separate stages of the delivery lifecycle.' },
      { type: 'p', text: 'This distinction is important when implementing notification delivery tracking.' },

      { type: 'h2', text: 'What Happens Inside Firebase Cloud Messaging?' },
      { type: 'p', text: 'After accepting the request, FCM processes the message and determines how to route it to the target device. The architecture can be simplified as follows:' },
      {
        type: 'code',
        lang: 'text',
        code: `         Backend Server
                |
                | HTTPS / HTTP v1
                |
                v
       FCM Backend Infrastructure
                |
                | Identify Target
                |
                v
       Platform Transport Layer
                |
          +-----+-----+
          |           |
          v           v
       Android       APNs
       Transport      |
          |           |
          v           v
       Android       iOS
       Device        Device`,
      },
      { type: 'p', text: 'The FCM backend is responsible for processing the request, generating message metadata, and routing the message through the appropriate platform transport.' },
      { type: 'p', text: 'For Android, FCM uses the **Android transport layer (ATL)**. For Apple devices, FCM routes messages through **Apple Push Notification service (APNs)**.' },
      { type: 'p', text: 'This is why FCM can provide a unified API for sending notifications to both Android and iOS devices.' },
      { type: 'p', text: 'However, the underlying delivery infrastructure is different.' },

      { type: 'h2', text: 'How Does Android Receive Notifications When the Application Is Not Running?' },
      { type: 'p', text: 'This is where things become interesting.' },
      { type: 'p', text: 'Imagine the following situation:' },
      {
        type: 'list',
        ordered: true,
        items: [
          'You open a Flutter application.',
          'The application registers with Firebase and obtains an FCM token.',
          'You close the application.',
          'Your backend sends a notification.',
        ],
      },
      { type: 'p', text: 'If the application is not running, how can Android receive the notification?' },
      { type: 'p', text: 'Does the application maintain a background WebSocket connection?' },
      { type: 'p', text: 'No.' },
      { type: 'p', text: 'On supported Android devices, Google Play services provides shared infrastructure for receiving push messages. This infrastructure maintains connectivity with Google\u2019s messaging servers independently of individual application processes.' },
      { type: 'p', text: 'To understand this properly, we need to examine two things:' },
      {
        type: 'list',
        items: [
          'Google Play services and its role in message delivery.',
          'The persistent network connection maintained by the device.',
        ],
      },

      { type: 'h3', text: 'Google Play Services: The System-Level Messaging Component' },
      { type: 'p', text: 'Google Play services is a system component that provides a collection of Google services and APIs to Android applications.' },
      { type: 'p', text: 'One of its responsibilities is supporting Firebase Cloud Messaging on supported Android devices.' },
      { type: 'p', text: 'The important design decision is that every application does not need to maintain its own persistent connection to Google\u2019s messaging infrastructure.' },
      { type: 'p', text: 'Instead, Google provides a shared, device-level messaging connection.' },
      { type: 'p', text: 'Consider what would happen if every application maintained its own persistent connection:' },
      {
        type: 'code',
        lang: 'text',
        code: `Application A -------- Connection A -------- Google
Application B -------- Connection B -------- Google
Application C -------- Connection C -------- Google
Application D -------- Connection D -------- Google`,
      },
      { type: 'p', text: 'Every connection would require network resources, periodic communication, connection-state management, and potentially additional battery consumption.' },
      { type: 'p', text: 'Now compare that with the shared approach:' },
      {
        type: 'code',
        lang: 'text',
        code: `                      Google Servers
                             |
                             |
                    Shared Messaging
                       Connection
                             |
                             v
                    Google Play Services
                             |
                  +----------+----------+
                  |          |          |
                  v          v          v
              Application A Application B Application C
                  |          |          |
                  v          v          v
               FCM SDK     FCM SDK     FCM SDK`,
      },
      { type: 'p', text: 'Instead of maintaining separate connections, applications can use the same system-managed messaging infrastructure.' },
      { type: 'p', text: 'Android\u2019s documentation explicitly describes FCM as providing a single persistent connection to the cloud that multiple applications can share. This significantly reduces the battery consumption that would result from maintaining separate persistent connections.' },
      { type: 'p', text: 'This is particularly important for mobile devices because network activity is one of the factors that affect battery consumption.' },
      { type: 'p', text: '**The key point:** The Flutter application does not own this connection. Google Play services manages the messaging infrastructure, so the connection can remain available even when the Flutter application\u2019s process is not running.' },
      { type: 'p', text: 'This architecture is available on supported Android devices with Google Play services. Devices without Google Play services may require a different push notification solution provided by the device manufacturer or another platform.' },

      { type: 'h3', text: 'Understanding the Android Network Connection' },
      { type: 'p', text: 'Now let\u2019s examine the actual network connection.' },
      { type: 'p', text: 'The device needs to communicate with Google\u2019s messaging infrastructure even when no application is actively using it. For this purpose, the Android messaging infrastructure maintains a long-lived connection to Google\u2019s servers. At the network level, this involves a persistent TCP connection secured with TLS.' },
      { type: 'p', text: 'The simplified connection lifecycle looks like this:' },
      {
        type: 'code',
        lang: 'text',
        code: `        Android Device
                |
                |
         Google Play Services
                |
                |
          TCP Connection
                |
                v
          TLS Handshake
                |
                v
         Google Messaging
             Server
                |
                |
         Connection Ready`,
      },
      { type: 'p', text: 'Once the connection is established, Google can send messages through it without requiring the application to create a new connection.' },
      { type: 'h3', text: 'Which ports does FCM use?' },
      { type: 'p', text: 'Google documents the following TCP ports for Android devices receiving FCM messages:' },
      { type: 'p', text: 'FCM usually uses port `5228`, but it can use `5229` or `5230` as well.' },
      { type: 'p', text: 'The ports matter particularly in corporate networks where firewalls restrict outgoing connections.' },
      { type: 'p', text: 'For example, imagine a company Wi-Fi network that allows normal HTTPS traffic on port `443` but blocks TCP connections on ports `5228`, `5229`, and `5230`.' },
      { type: 'p', text: 'A backend might successfully send a message to FCM, but the Android device could have trouble maintaining its connection to Google\u2019s messaging infrastructure.' },
      { type: 'p', text: 'The backend-to-FCM connection and the device-to-FCM connection are separate network paths. Both must work for successful delivery.' },
      { type: 'p', text: 'Firebase recommends allowing the required outbound connections rather than relying on fixed Google server IP addresses, because those addresses can change.' },
      { type: 'p', text: 'Reference: [Firebase Cloud Messaging \u2014 Network Configuration](https://firebase.google.com/docs/cloud-messaging/network-configuration).' },
      { type: 'h3', text: 'What is MCS?' },
      { type: 'p', text: 'You may also come across the term **Mobile Connection Server (MCS)** when researching Android push notification internals.' },
      { type: 'p', text: 'MCS is associated with Google\u2019s historical Android messaging infrastructure.' },
      { type: 'p', text: 'It is useful context when investigating how Google\u2019s device-to-cloud messaging system evolved.' },
      { type: 'p', text: 'However, we should be careful here: the internal protocol and implementation used by Google Play services are not a public application-level contract.' },
      { type: 'p', text: 'Google\u2019s current FCM documentation describes the shared persistent connection and network requirements, but application developers do not need to implement MCS or communicate with it directly.' },
      { type: 'p', text: 'Therefore, the most useful technical model is:' },
      {
        type: 'list',
        items: [
          'TCP provides the underlying transport connection.',
          'TLS protects the connection.',
          'Google Play services manages the device-side messaging infrastructure.',
          'FCM routes messages to the appropriate application instance.',
        ],
      },
      { type: 'p', text: 'We should not assume that every internal protocol detail is publicly documented or guaranteed to remain unchanged.' },
      { type: 'h3', text: 'How Does a Message Reach the Correct Application?' },
      { type: 'p', text: 'Now we know that Google Play services maintains a shared connection. But a device may have dozens of applications registered with FCM. How does Google know which application should receive a particular message?' },
      { type: 'p', text: 'This is where the FCM registration token becomes important. Remember that the token identifies a particular application instance. When the backend sends a message, it includes the target token:' },
      {
        type: 'code',
        lang: 'json',
        code: `{
  "message": {
    "token": "FCM_REGISTRATION_TOKEN",
    "notification": {
      "title": "New Order",
      "body": "You have received a new order."
    }
  }
}`,
      },
      { type: 'p', text: 'FCM uses that token to identify the intended recipient. Conceptually, the delivery process looks like this:' },
      {
        type: 'code',
        lang: 'text',
        code: `         FCM Backend
                   |
                   | Target FCM Token
                   |
                   v
          Android Transport Layer
                   |
                   v
           Google Play Services
                   |
                   | Identify Recipient
                   |
                   v
              Target App
                   |
                   v
             Notification
               Handling`,
      },
      { type: 'p', text: 'The exact internal dispatch mechanism between Google Play services, Android system components, and the application SDK is an implementation detail.' },
      { type: 'p', text: 'We should not assume a specific internal IPC or broadcast mechanism unless it is documented for the particular Android version and SDK implementation.' },
      { type: 'p', text: 'However, at the application level, the result is clear: FCM delivers the message to the appropriate application instance.' },
      { type: 'h3', text: 'What Happens If the Flutter Application Process Is Terminated?' },
      { type: 'p', text: 'This is the most important part. Suppose the user swipes away the Flutter application from the recent apps screen. The Flutter engine and the application\u2019s process may no longer be running.' },
      { type: 'p', text: 'However, Google Play services is a separate system component. Its messaging connection is not owned by the Flutter application. Therefore, the system can still receive an eligible FCM notification.' },
      { type: 'p', text: 'For a notification message received while the application is in the background or its process is absent, Android can display the notification without starting the Flutter application just to render it.' },
      { type: 'p', text: 'The flow is:' },
      {
        type: 'code',
        lang: 'text',
        code: `        Backend Server
                    |
                    v
                   FCM
                    |
                    v
           Android Transport
                    |
                    v
          Google Play Services
                    |
                    v
             Android System
                    |
                    v
           Notification Display`,
      },
      { type: 'p', text: 'With FCM, the system-managed messaging connection is independent of the application\u2019s process.' },
      { type: 'p', text: '**Important distinction:** This does not mean Android will always execute your application\u2019s background code. Displaying an eligible notification and executing application code are two different operations.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'list',
        items: [
          'A notification payload can be displayed by the system when the application is in the background.',
          'A data message requires application-side processing, subject to Android\u2019s background execution rules.',
          'A force-stopped application is a special case. Android restricts its ability to receive and process messages until the user launches it again.',
        ],
      },
      { type: 'p', text: 'This is why push notification delivery and background task execution should not be treated as the same thing.' },

      { type: 'h2', text: 'How Does iOS Receive Notifications When the Application Is Not Running?' },
      { type: 'p', text: 'Apple uses a different push notification infrastructure. Instead of Google\u2019s Android transport layer, Apple devices use **Apple Push Notification service (APNs)**. APNs is Apple\u2019s cloud-based service responsible for delivering remote notifications to Apple devices.' },
      { type: 'p', text: 'When we integrate Firebase Messaging into an iOS application, FCM communicates with APNs to deliver the notification.' },
      { type: 'p', text: 'The architecture looks like this:' },
      {
        type: 'code',
        lang: 'text',
        code: `               Application Backend
                      |
                      |
                 HTTPS Request
                      |
                      v
             Firebase Cloud Messaging
                      |
                      |
                      v
                     APNs
                      |
                      |
              Apple Push Infrastructure
                      |
                      v
                 iOS Device
                      |
                      v
                     apsd
                      |
                      v
             iOS Notification System
                      |
                      v
                Notification Display`,
      },
      { type: 'p', text: 'To understand how this works, we need to examine APNs, the `apsd` daemon, and the persistent connection between an iOS device and Apple\u2019s servers.' },
      { type: 'h3', text: 'Apple Push Notification Service (APNs)' },
      { type: 'p', text: 'APNs is Apple\u2019s centralized infrastructure for delivering remote notifications to Apple devices.' },
      { type: 'p', text: 'The important architectural concept is similar to Android: individual applications do not need to maintain their own permanent connections to Apple\u2019s notification servers.' },
      { type: 'p', text: 'Instead, iOS maintains system-level connectivity to APNs.' },
      { type: 'p', text: 'When an application registers for remote notifications, iOS communicates with APNs and obtains an APNs device token.' },
      { type: 'p', text: 'Conceptually:' },
      {
        type: 'code',
        lang: 'text',
        code: `              iOS Application
                     |
                     | Register for Remote Notifications
                     |
                     v
                    APNs
                     |
                     | APNs Device Token
                     |
                     v
              iOS Application`,
      },
      { type: 'p', text: 'When Firebase Messaging is integrated, Firebase uses the APNs registration information to establish the relationship between the Apple device and the FCM registration token.' },
      { type: 'p', text: 'The Flutter application generally works with the FCM token, while Firebase handles the integration with APNs.' },
      { type: 'p', text: 'There are therefore two identifiers worth distinguishing:' },
      {
        type: 'list',
        items: [
          '**APNs device token:** Identifies the application-device registration with Apple\u2019s push notification service.',
          '**FCM registration token:** Identifies the Firebase application instance used by the backend when sending through FCM.',
        ],
      },
      { type: 'h3', text: 'What Is `apsd`?' },
      { type: 'p', text: '`apsd` stands for Apple Push Service daemon. A daemon is a background system process that runs independently of normal application processes and provides system-level services.' },
      { type: 'p', text: 'On iOS, `apsd` is associated with Apple\u2019s push notification infrastructure.' },
      { type: 'p', text: 'It is responsible for maintaining the device-side connection to APNs and participating in the system\u2019s push message handling.' },
      { type: 'p', text: 'The persistent APNs connection belongs to the operating system\u2019s push infrastructure, not to your Flutter application.' },
      { type: 'p', text: 'Consider the following simplified architecture:' },
      {
        type: 'code',
        lang: 'text',
        code: `                  Apple APNs Servers
                          |
                          |
                 Persistent Connection
                          |
                          v
                         apsd
                          |
                          |
                 iOS System Services
                          |
                  +-------+-------+
                  |               |
                  v               v
             Application A   Application B
                  |               |
                  v               v
             Notification     Notification
                Handling        Handling`,
      },
      { type: 'p', text: 'The diagram represents the logical architecture, not a complete description of Apple\u2019s internal process communication.' },
      { type: 'p', text: 'The important point is that `apsd` can maintain the system-level connection independently of whether a particular application is running.' },
      { type: 'p', text: 'When a push message arrives, the operating system can route it through its notification infrastructure.' },

      { type: 'h3', text: 'Understanding the APNs Network Connection' },
      { type: 'p', text: 'Let\u2019s look at the network connection itself.' },
      { type: 'p', text: 'Apple documents that iOS and other Apple devices need a persistent connection to APNs. This connection allows the device to receive push notifications and other system messages.' },
      { type: 'p', text: 'At the network level, Apple documents TCP port `5223` for device-to-APNs communication.' },
      { type: 'p', text: 'If the device cannot connect through port `5223`, TCP port `443` can be used as a fallback in the documented network configurations.' },
      { type: 'p', text: 'The simplified architecture looks like this:' },
      {
        type: 'code',
        lang: 'text',
        code: `                iOS Device
                     |
                     |
                    apsd
                     |
                     |
              TCP Connection
                     |
                     v
               TLS Security
                     |
                     v
              Apple APNs Servers`,
      },
      { type: 'p', text: 'Let\u2019s understand the network requirements:' },
      {
        type: 'list',
        items: [
          '**TCP port 5223 (Device to APNs):** Used for the primary persistent connection between an Apple device and APNs.',
          '**TCP port 443 (Device to Apple):** Can be used as a fallback when the device cannot establish connectivity through port 5223.',
          '**TCP port 443 or 2197 (Provider to APNs):** Used by the provider server to send notification requests to APNs over HTTP/2 secured with TLS.',
        ],
      },
      { type: 'p', text: 'Notice that the provider-to-APNs connection is different from the device-to-APNs connection.' },
      { type: 'p', text: 'The backend or push provider uses Apple\u2019s provider API, while the device maintains its own system-managed connection.' },
      { type: 'h3', text: 'What protocol does APNs use?' },
      { type: 'p', text: 'There are two different communication paths to understand.' },
      { type: 'p', text: '**1. Provider server to APNs**' },
      { type: 'p', text: 'When a backend sends notifications directly to APNs, it uses Apple\u2019s HTTP/2-based provider API over TLS.' },
      { type: 'p', text: 'For example, the production endpoint is:' },
      {
        type: 'code',
        lang: 'text',
        code: `https://api.push.apple.com`,
      },
      { type: 'p', text: 'The development endpoint is:' },
      {
        type: 'code',
        lang: 'text',
        code: `https://api.sandbox.push.apple.com`,
      },
      { type: 'p', text: 'The provider authenticates using an APNs authentication token or certificate-based authentication.' },
      { type: 'p', text: 'The provider sends an HTTP/2 request containing the notification payload and the target APNs device token.' },
      { type: 'p', text: 'When using Firebase, FCM handles this provider-to-APNs communication on behalf of your backend.' },
      { type: 'p', text: '**2. iOS device to APNs**' },
      { type: 'p', text: 'The device maintains its own system-managed connection to Apple\u2019s push infrastructure. Apple documents the required network connectivity, including TCP port `5223` and the fallback to `443`.' },
      { type: 'p', text: 'However, the internal device-side APNs messaging protocol is not a public application-level API.' },
      { type: 'p', text: 'Therefore, we should not assume that the device uses the same HTTP/2 provider protocol that Apple\u2019s backend API exposes to developers.' },
      { type: 'p', text: 'This distinction matters because the fact that APNs uses HTTP/2 for provider requests does not mean the iOS device maintains an HTTP/2 connection to APNs.' },

      { type: 'h2', text: 'How Does `apsd` Receive and Handle a Push Notification?' },
      { type: 'p', text: 'Let\u2019s connect the components.' },
      { type: 'p', text: 'Suppose your backend sends a notification to an iOS user through FCM.' },
      { type: 'p', text: 'The process can be understood as follows:' },
      {
        type: 'list',
        ordered: true,
        items: [
          'The backend sends an authenticated HTTPS request to FCM.',
          'FCM identifies that the target application instance belongs to an Apple device.',
          'FCM forwards the notification to APNs using Apple\u2019s push notification infrastructure.',
          'APNs identifies the target device and application registration.',
          'APNs delivers the notification through the device\u2019s system-managed connection.',
          'The iOS push notification infrastructure, associated with `apsd`, receives and participates in handling the incoming push.',
          'iOS processes the notification according to its payload, application configuration, and current application state.',
          'For an eligible alert notification, iOS can display the notification without starting the Flutter application.',
        ],
      },
      { type: 'p', text: 'The complete flow looks like this:' },
      {
        type: 'code',
        lang: 'text',
        code: `            Application Backend
                    |
                    | FCM HTTP v1
                    |
                    v
           Firebase Cloud Messaging
                    |
                    | APNs Provider Interface
                    |
                    v
                   APNs
                    |
                    | Device Push Connection
                    |
                    v
                   apsd
                    |
                    v
           iOS Notification Services
                    |
                    v
            Notification Display`,
      },
      { type: 'p', text: 'The exact internal handoff between `apsd`, notification services, and application processes is managed by iOS. Developers interact with the documented notification APIs rather than implementing this internal communication themselves.' },
      { type: 'p', text: '**Important:** `apsd` should not be thought of as a replacement for the Flutter application\u2019s notification handler. It is part of the operating system\u2019s push infrastructure. The application receives callbacks only when iOS decides that the message type and application state permit application-level handling.' },
      { type: 'h3', text: 'Why Can iOS Display Notifications Without Running the Application?' },
      { type: 'p', text: 'Imagine the user has completely closed your Flutter application. The application\u2019s Dart isolate is not running, and the Flutter engine is not active.' },
      { type: 'p', text: 'However, `apsd` is an operating-system daemon, not a process owned by your application. It can maintain the APNs connection independently.' },
      { type: 'p', text: 'When an eligible alert notification arrives, iOS can process and display it using system notification services. The application does not need to start simply to display the notification.' },
      { type: 'p', text: 'This is the key difference between a remote alert notification and application background execution.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'list',
        items: [
          'An alert notification can be displayed by iOS while the application is not running.',
          'A notification tap can launch the application and deliver the notification interaction.',
          'A silent notification may request background execution, but iOS controls whether and when that execution happens.',
        ],
      },
      { type: 'p', text: 'Silent notifications are best-effort. Developers should not assume that iOS will always wake an application to process one.' },

      { type: 'h2', text: 'Why Doesn\u2019t the Application Need to Be Running?' },
      { type: 'p', text: 'Now we can answer the central question. How can a device receive a notification when the application is terminated?' },
      { type: 'p', text: 'Because the push notification connection is not owned by the application. It is managed by the operating system\u2019s messaging infrastructure. Consider a traditional WebSocket-based communication system:' },
      {
        type: 'code',
        lang: 'text',
        code: `Application
    |
    | WebSocket Connection
    |
    v
Backend Server`,
      },
      { type: 'p', text: 'If the application process is terminated, the WebSocket connection is normally lost. Push notification infrastructure works differently:' },
      {
        type: 'code',
        lang: 'text',
        code: `Application Backend
        |
        v
   Push Provider
        |
        v
System-Managed Connection
        |
        v
   Mobile OS
        |
        v
Notification Display`,
      },
      { type: 'p', text: 'The application does not need to maintain a connection.' },
      { type: 'p', text: 'The operating system maintains the required connectivity and can receive eligible messages independently of the application process.' },
      { type: 'p', text: 'This is one of the main reasons push notification services are more suitable for mobile applications than maintaining a permanent WebSocket connection from every application.' },

      { type: 'h2', text: 'What Happens When the Device Is Offline?' },
      { type: 'p', text: 'What happens if the device has no internet connection when the backend sends a notification?' },
      { type: 'p', text: 'Push notification services can retain eligible messages for later delivery, subject to their storage and expiration rules.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'text',
        code: `Backend
   |
   | Send Notification
   |
   v
FCM
   |
   | Device Offline
   |
   v
Store Eligible Message Temporarily
   |
   |
   | Device Comes Online
   |
   v
Deliver Message`,
      },
      { type: 'p', text: 'However, this does not mean every notification is guaranteed to be delivered.' },
      { type: 'p', text: 'Push notifications are a best-effort delivery mechanism. Messages can expire, be replaced under certain collapse rules, or fail because of invalid tokens, device restrictions, or platform-specific policies.' },
      { type: 'p', text: 'FCM supports the `ttl` field to control how long a message may be retained for delivery.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'json',
        code: `{
  "message": {
    "token": "FCM_REGISTRATION_TOKEN",
    "notification": {
      "title": "Order Update",
      "body": "Your order is being processed."
    },
    "android": {
      "ttl": "3600s"
    }
  }
}`,
      },
      { type: 'p', text: 'Here, the message has a time-to-live of one hour.' },
      { type: 'p', text: 'If the device cannot receive the message within that period, the message can expire instead of being delivered later.' },
      { type: 'p', text: 'For important business events, the backend should always maintain the actual state in its database. A push notification should be treated as a signal to the application, not as the source of truth.' },

      { type: 'h2', text: 'How Does Flutter Receive the Notification?' },
      { type: 'p', text: 'So far, we have discussed how the message reaches the operating system. Now let\u2019s look at the Flutter application.' },
      { type: 'p', text: 'The `firebase_messaging` package provides APIs to handle incoming messages and notification interactions.' },
      { type: 'p', text: 'First, initialize Firebase:' },
      {
        type: 'code',
        lang: 'dart',
        code: `await Firebase.initializeApp();`,
      },
      { type: 'p', text: 'Then request notification permission where required:' },
      {
        type: 'code',
        lang: 'dart',
        code: `final settings =
    await FirebaseMessaging.instance.requestPermission();`,
      },
      { type: 'p', text: 'Listen for foreground messages:' },
      {
        type: 'code',
        lang: 'dart',
        code: `FirebaseMessaging.onMessage.listen((RemoteMessage message) {
  debugPrint('Title: \${message.notification?.title}');
  debugPrint('Body: \${message.notification?.body}');
});`,
      },
      { type: 'p', text: 'Handle notification taps when the application is already running in the background:' },
      {
        type: 'code',
        lang: 'dart',
        code: `FirebaseMessaging.onMessageOpenedApp.listen((RemoteMessage message) {
  debugPrint('Notification tapped');
});`,
      },
      { type: 'p', text: 'Handle the case where the application was launched by tapping a notification:' },
      {
        type: 'code',
        lang: 'dart',
        code: `final RemoteMessage? initialMessage =
    await FirebaseMessaging.instance.getInitialMessage();`,
      },
      {
        type: 'code',
        lang: 'dart',
        code: `if (initialMessage != null) {
  debugPrint('Application opened from notification');
}`,
      },
      { type: 'p', text: 'One important detail is that receiving a remote notification and displaying a notification are not always the same operation.' },
      { type: 'p', text: 'For example, when a notification message arrives while the application is in the background, the operating system or platform SDK may display it automatically.' },
      { type: 'p', text: 'When the application is in the foreground, the developer generally needs to decide how to present the notification. In Flutter, packages such as `flutter_local_notifications` are commonly used for this purpose.' },

      { type: 'h2', text: 'Putting Everything Together' },
      { type: 'p', text: 'Let\u2019s summarize the complete lifecycle using an e-commerce example. A user places an order, and the backend wants to notify the user that the order has been confirmed.' },
      { type: 'p', text: 'The complete process looks like this:' },
      {
        type: 'code',
        lang: 'text',
        code: `1. USER PLACES AN ORDER
          |
          v
2. BACKEND PROCESSES THE ORDER
          |
          v
3. BACKEND CREATES A NOTIFICATION
          |
          v
4. BACKEND AUTHENTICATES WITH GOOGLE
   Using Service Account / OAuth 2.0
          |
          v
5. BACKEND SENDS HTTPS REQUEST TO FCM
   Using FCM HTTP v1 API
          |
          v
6. FCM ACCEPTS AND PROCESSES THE MESSAGE
          |
          v
7. FCM IDENTIFIES THE TARGET PLATFORM
          |
          +---------------------+
          |                     |
          v                     v
      ANDROID                  iOS
          |                     |
          v                     v
   Android Transport           APNs
          |                     |
          v                     v
   Google Play Services        apsd
          |                     |
          v                     v
   Android Notification     iOS Notification
        System                  System
          |                     |
          v                     v
   DISPLAY NOTIFICATION     DISPLAY NOTIFICATION`,
      },

      { type: 'h2', text: 'Conclusion' },
      { type: 'p', text: 'Push notifications are more than a simple API call from a backend to a mobile application.' },
      { type: 'p', text: 'They rely on a distributed architecture involving application servers, authentication services, cloud messaging infrastructure, platform-specific transport layers, and operating-system-level notification services.' },
      { type: 'p', text: 'The most important concepts to remember are:' },
      {
        type: 'list',
        items: [
          'The FCM registration token identifies an application instance; it is not a persistent network connection.',
          'The backend communicates with FCM using the HTTP v1 API over HTTPS.',
          'FCM HTTP v1 uses OAuth 2.0 authentication, typically through a service account in a trusted backend environment.',
          'Android uses the Android Transport Layer and shared messaging infrastructure provided through Google Play services on supported devices.',
          'Google\u2019s Android messaging infrastructure maintains a persistent device-to-cloud connection that applications can share.',
          'iOS uses Apple Push Notification service (APNs), with system-level push infrastructure associated with the `apsd` daemon.',
          'The operating system manages device-side push connectivity, so the application does not need to maintain its own WebSocket connection.',
          'A successful FCM API response means the message was accepted, not necessarily delivered or displayed.',
          'Push notifications are best-effort. The backend database should remain the source of truth.',
        ],
      },
      { type: 'p', text: 'Once we understand this architecture, integrating push notifications into Flutter becomes much easier to reason about. We are no longer simply calling a package API; we understand the infrastructure responsible for delivering a message from our backend to a device.' },

      { type: 'h2', text: 'References' },
      {
        type: 'list',
        ordered: true,
        items: [
          '[Firebase Cloud Messaging \u2014 Architectural Overview](https://firebase.google.com/docs/cloud-messaging/fcm-architecture)',
          '[Firebase Cloud Messaging \u2014 Send Messages Using HTTP v1 API](https://firebase.google.com/docs/cloud-messaging/send/v1-api)',
          '[FCM HTTP v1 \u2014 REST API Reference](https://firebase.google.com/docs/reference/fcm/rest/v1/projects.messages/send)',
          '[Firebase Cloud Messaging \u2014 Network Configuration](https://firebase.google.com/docs/cloud-messaging/network-configuration)',
          '[Firebase Cloud Messaging \u2014 Troubleshooting and FAQ](https://firebase.google.com/docs/cloud-messaging/troubleshooting)',
          '[Android Developers \u2014 Optimize for Doze and App Standby](https://developer.android.com/training/monitoring-device-state/doze-standby)',
          '[Apple \u2014 If Your Apple Devices Aren\u2019t Receiving Apple Push Notifications](https://support.apple.com/en-us/102266)',
          '[Apple Platform Deployment \u2014 Configure Devices to Work with APNs](https://support.apple.com/guide/deployment/configure-devices-to-work-with-apns-dep2de55389a/web)',
          '[Apple Developer \u2014 Establishing a Connection to APNs](https://developer.apple.com/documentation/usernotifications/establishing-a-connection-to-apns)',
          '[Apple Developer \u2014 Sending Notification Requests to APNs](https://developer.apple.com/documentation/UserNotifications/sending-notification-requests-to-apns)',
        ],
      },
    ],
  },

  {
    slug: 'understanding-flutter-layout-constraints',
    title: 'Understanding Flutter Layout Constraints: How Flutter Actually Decides Widget Sizes',
    subtitle:
      'Flutter determines widget dimensions through a constraint-based layout system. The process is handled by `BoxConstraints`, which defines the permitted dimensions, and the rendering layer, which calculates widget sizes and positions through `RenderBox` and `RenderFlex`.',
    tags: ['Flutter', 'Dart', 'Layout'],
    excerpt:
      'Flutter determines widget dimensions through a constraint-based layout system. The process is handled by BoxConstraints, which defines the permitted dimensions, and the rendering layer, which calculates widget sizes and positions through RenderBox and RenderFlex.',
    repo: null,
    url: 'https://medium.com/@anjumarnab050/understanding-flutter-layout-constraints-how-flutter-actually-decides-widget-sizes-1ecea6a6aec9',
    content: [
      { type: 'p', text: 'You set `width: 100`, but the widget occupies the entire screen. You put an `Expanded` inside a `Column`, and suddenly Flutter throws an exception. You wrap something in a `Center`, and the layout starts behaving differently.' },
      { type: 'p', text: 'These problems often lead developers to try different combinations of `Container`, `SizedBox`, `Expanded`, and `Center` until the UI looks correct.' },
      { type: 'p', text: 'But there is a better approach: understand how Flutter\u2019s layout system actually works.' },
      { type: 'p', text: 'Flutter uses a constraint-based layout model. A widget does not independently decide its dimensions. Instead, its parent provides a range of permissible dimensions, and the widget must choose its size within that range.' },
      { type: 'p', text: 'The fundamental rule is:' },
      { type: 'quote', text: 'Constraints go down. Sizes go up. Parent sets position.' },

      { type: 'h2', text: '1. Understanding the Flutter layout model' },
      { type: 'p', text: 'Before discussing individual widgets, we need to understand how Flutter approaches layout.' },
      { type: 'p', text: 'Unlike developers coming from traditional HTML/CSS layouts, Flutter developers should not assume that assigning a width or height directly determines the final dimensions of a widget.' },
      { type: 'p', text: 'Consider this example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Container(width: 100, height: 100, color: Colors.red)`,
      },
      { type: 'p', text: 'You might expect this widget to always occupy exactly 100 \u00d7 100 logical pixels.' },
      { type: 'p', text: 'However, that is not necessarily true.' },
      { type: 'p', text: 'If its parent requires it to occupy the entire available screen area, the parent constraints take precedence over the requested dimensions.' },
      { type: 'p', text: 'This happens because Flutter uses a parent-to-child constraint negotiation process.' },

      { type: 'h3', text: 'The three fundamental rules' },
      { type: 'p', text: 'Flutter\u2019s layout process can be divided into three stages:' },
      { type: 'p', text: '**1. Constraints go down**' },
      { type: 'p', text: 'Every widget receives constraints from its parent. These constraints specify the minimum and maximum width and height the widget is allowed to occupy.' },
      { type: 'p', text: '**2. Sizes go up**' },
      { type: 'p', text: 'After receiving constraints, a widget determines its dimensions and reports its chosen size back to its parent.' },
      { type: 'p', text: '**3. Parent sets position**' },
      { type: 'p', text: 'The parent decides where the child should be positioned within the parent\u2019s own coordinate space.' },
      { type: 'p', text: 'For example, consider:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Center(
  child: Container(
    width: 100,
    height: 100,
    color: Colors.red,
  ),
)`,
      },
      { type: 'p', text: 'The layout process looks approximately like this:' },
      {
        type: 'list',
        ordered: true,
        items: [
          'The screen provides constraints to `Center`.',
          '`Center` occupies the available screen area.',
          '`Center` loosens the constraints passed to its child.',
          'The `Container` requests 100 \u00d7 100.',
          'The child selects that size because it is permitted by the constraints.',
          '`Center` positions the child in the middle of its available area.',
        ],
      },
      { type: 'p', text: 'The important observation is that `Center` does not simply add visual alignment. It also changes how constraints are passed to its child.' },
      { type: 'p', text: 'That is why adding `Center` can change the dimensions of a widget.' },

      { type: 'h2', text: '2. What exactly is a constraint?' },
      { type: 'p', text: 'To understand this mechanism technically, we need to look at the `BoxConstraints` class. Flutter represents box constraints using four values:' },
      {
        type: 'list',
        items: ['`minWidth`', '`maxWidth`', '`minHeight`', '`maxHeight`'],
      },
      { type: 'p', text: 'Conceptually, a constraint looks like this:' },
      {
        type: 'code',
        lang: 'dart',
        code: `BoxConstraints(
  minWidth: 0,
  maxWidth: 300,
  minHeight: 0,
  maxHeight: 500,
)`,
      },
      { type: 'p', text: 'This means that the child can choose:' },
      {
        type: 'list',
        items: [
          'A width between 0 and 300 logical pixels.',
          'A height between 0 and 500 logical pixels.',
        ],
      },
      { type: 'p', text: 'The widget is free to choose its preferred dimensions, provided that they satisfy these restrictions.' },
      { type: 'p', text: 'Mathematically:' },
      {
        type: 'code',
        lang: 'text',
        code: `minWidth <= width <= maxWidth

minHeight <= height <= maxHeight`,
      },
      { type: 'p', text: 'This is the foundation of Flutter\u2019s box layout system.' },

      { type: 'h3', text: 'Tight constraints' },
      { type: 'p', text: 'A tight constraint means the minimum and maximum dimensions are equal.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `BoxConstraints.tightFor(width: 200, height: 100)`,
      },
      { type: 'p', text: 'This is equivalent to:' },
      {
        type: 'code',
        lang: 'text',
        code: `minWidth  = 200
maxWidth  = 200`,
      },
      {
        type: 'code',
        lang: 'text',
        code: `minHeight = 100
maxHeight = 100`,
      },
      { type: 'p', text: 'There is no freedom for the child to choose a different size.' },
      { type: 'p', text: 'It must occupy exactly 200 \u00d7 100 logical pixels.' },

      { type: 'h3', text: 'Loose constraints' },
      { type: 'p', text: 'A loose constraint allows a child to choose a smaller size while maintaining an upper limit.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `BoxConstraints.loose(const Size(300, 500))`,
      },
      { type: 'p', text: 'Conceptually:' },
      {
        type: 'code',
        lang: 'text',
        code: `minWidth  = 0
maxWidth  = 300`,
      },
      {
        type: 'code',
        lang: 'text',
        code: `minHeight = 0
maxHeight = 500`,
      },
      { type: 'p', text: 'The child can occupy any valid size within those boundaries.' },
      { type: 'p', text: 'This is the kind of constraint transformation that makes widgets such as `Center` useful.' },

      { type: 'h3', text: 'Unbounded constraints' },
      { type: 'p', text: 'An unbounded constraint means that one or both maximum dimensions are infinite.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `BoxConstraints(
  minWidth: 0,
  maxWidth: double.infinity,
  minHeight: 0,
  maxHeight: 500,
)`,
      },
      { type: 'p', text: 'The child has no finite maximum width imposed by this constraint.' },
      { type: 'p', text: 'However, unbounded does not mean that Flutter can render an infinitely large widget.' },
      { type: 'p', text: 'It means that the parent has not provided a finite upper limit in that dimension.' },
      { type: 'p', text: 'A widget that attempts to expand as much as possible cannot meaningfully determine its size when that dimension is unbounded.' },
      { type: 'p', text: 'This distinction becomes especially important when working with scrollable widgets and flex layouts.' },

      { type: 'h2', text: '3. Why does a Container sometimes ignore its width and height?' },
      { type: 'p', text: 'Let\u2019s investigate one of the most common misunderstandings.' },
      { type: 'p', text: 'Consider:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Container(width: 100, height: 100, color: Colors.red)`,
      },
      { type: 'p', text: 'When placed directly inside the application\u2019s root screen, the container may occupy the entire screen rather than its requested 100 \u00d7 100 dimensions.' },
      { type: 'p', text: 'Why?' },
      { type: 'p', text: 'Because the root layout provides tight constraints to its child.' },
      { type: 'p', text: 'For example, suppose the screen provides:' },
      {
        type: 'code',
        lang: 'text',
        code: `minWidth  = 400
maxWidth  = 400`,
      },
      {
        type: 'code',
        lang: 'text',
        code: `minHeight = 800
maxHeight = 800`,
      },
      { type: 'p', text: 'The `Container` requests:' },
      {
        type: 'code',
        lang: 'text',
        code: `width  = 100
height = 100`,
      },
      { type: 'p', text: 'But the incoming constraints require:' },
      {
        type: 'code',
        lang: 'text',
        code: `width  = 400
height = 800`,
      },
      { type: 'p', text: 'Both requirements cannot be satisfied simultaneously.' },
      { type: 'p', text: 'The incoming constraints win.' },
      { type: 'p', text: 'Therefore, the final size is: 400 \u00d7 800' },
      { type: 'p', text: 'This is why a width or height specified by a child cannot override tight constraints imposed by its parent.' },

      { type: 'h3', text: 'The solution: introduce a widget that loosens constraints' },
      { type: 'p', text: 'Now consider:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Center(
  child: Container(
    width: 100,
    height: 100,
    color: Colors.red,
  ),
)`,
      },
      { type: 'p', text: "The `Center` receives the screen's tight constraints but does not pass those same tight constraints directly to its child." },
      { type: 'p', text: 'Instead, it allows the child to choose a smaller size within the available space.' },
      { type: 'p', text: 'The `Container` can now select 100 \u00d7 100.' },
      { type: 'p', text: 'This is a useful example of why understanding constraint propagation is more effective than memorizing random widget combinations.' },

      { type: 'h2', text: '4. How different widgets handle constraints' },
      { type: 'p', text: 'Not all Flutter widgets behave identically.' },
      { type: 'p', text: 'The documentation describes three broad categories of box behavior.' },

      { type: 'h3', text: '4.1 Widgets that try to become as large as possible' },
      { type: 'p', text: 'Examples:' },
      { type: 'list', items: ['`Center`', '`ListView`'] },
      { type: 'p', text: 'These widgets generally try to occupy as much available space as their incoming constraints permit.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Center(
  child: Container(
    width: 100,
    height: 100,
    color: Colors.red,
  ),
)`,
      },
      { type: 'p', text: 'The `Center` expands to the available area, while allowing its child to be smaller.' },
      { type: 'p', text: 'An important distinction: the parent widget\u2019s desire to occupy maximum space does not necessarily mean that its child must also occupy maximum space.' },

      { type: 'h3', text: '4.2 Widgets that try to match their children\u2019s dimensions' },
      { type: 'p', text: 'Examples:' },
      { type: 'list', items: ['`Transform`', '`Opacity`'] },
      { type: 'p', text: 'These widgets generally size themselves based on their child, subject to the constraints received from their parent.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Opacity(
  opacity: 0.5,
  child: Container(
    width: 100,
    height: 100,
    color: Colors.red,
  ),
)`,
      },
      { type: 'p', text: 'The `Opacity` widget does not inherently need to occupy the entire available screen area. Its size is generally determined by its child, within the incoming constraints.' },

      { type: 'h3', text: '4.3 Widgets that have a preferred size' },
      { type: 'p', text: 'Examples:' },
      { type: 'list', items: ['`Image`', '`Text`'] },
      { type: 'p', text: 'These widgets have sizing behavior based on their content, configuration, and incoming constraints.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Text('Hello Flutter', style: TextStyle(fontSize: 20))`,
      },
      { type: 'p', text: 'The text\u2019s natural dimensions depend on factors such as its content, font size, font metrics, and text layout configuration.' },
      { type: 'p', text: 'However, it still has to respect the constraints provided by its parent.' },

      { type: 'h3', text: 'An important exception: Container' },
      { type: 'p', text: '`Container` is interesting because its behavior changes depending on its constructor arguments.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Container(color: Colors.red)`,
      },
      { type: 'p', text: 'A container without explicit dimensions or a child may attempt to become as large as possible.' },
      { type: 'p', text: 'But:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Container(width: 100, height: 100, color: Colors.red)`,
      },
      { type: 'p', text: 'It attempts to use its requested dimensions, provided the incoming constraints permit them.' },
      { type: 'p', text: 'And:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Container(
  padding: const EdgeInsets.all(16),
  child: const Text('Hello'),
)`,
      },
      { type: 'p', text: 'It considers its child\u2019s dimensions and adds its own padding when determining its size.' },
      { type: 'p', text: 'Therefore, it is incorrect to assume that every `Container` behaves in exactly the same way.' },

      { type: 'h2', text: '5. Understanding ConstrainedBox and constraint composition' },
      { type: 'p', text: '`ConstrainedBox` is one of the most useful widgets for understanding how Flutter combines constraints.' },
      { type: 'p', text: 'Consider:' },
      {
        type: 'code',
        lang: 'dart',
        code: `ConstrainedBox(
  constraints: const BoxConstraints(
    minWidth: 70,
    minHeight: 70,
    maxWidth: 150,
    maxHeight: 150,
  ),
  child: Container(
    width: 10,
    height: 10,
    color: Colors.red,
  ),
)`,
      },
      { type: 'p', text: 'You might expect the container to become 70 \u00d7 70.' },
      { type: 'p', text: 'However, that is not guaranteed.' },
      { type: 'p', text: 'Why?' },
      { type: 'p', text: 'Because `ConstrainedBox` does not replace the constraints received from its parent. It imposes additional constraints on top of them.' },
      { type: 'p', text: 'Suppose its parent provides tight constraints of 400 \u00d7 800.' },
      { type: 'p', text: 'The `ConstrainedBox` cannot override those incoming constraints with its own maximum width of 150.' },
      { type: 'p', text: 'The effective constraints remain tight at 400 \u00d7 800.' },
      { type: 'p', text: 'Now introduce `Center`:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Center(
  child: ConstrainedBox(
    constraints: const BoxConstraints(
      minWidth: 70,
      minHeight: 70,
      maxWidth: 150,
      maxHeight: 150,
    ),
    child: Container(
      width: 10,
      height: 10,
      color: Colors.red,
    ),
  ),
)`,
      },
      { type: 'p', text: 'The `Center` loosens the constraints passed to `ConstrainedBox`.' },
      { type: 'p', text: 'Now the additional constraints can take effect.' },
      { type: 'p', text: 'The container wants to be 10 \u00d7 10, but its minimum permitted dimensions are 70 \u00d7 70.' },
      { type: 'p', text: 'Therefore, its final size becomes 70 \u00d7 70.' },
      { type: 'p', text: 'This illustrates an important principle:' },
      { type: 'p', text: '**Constraints are composed through the widget tree. A child cannot use its own constraints to violate restrictions imposed by an ancestor.**' },

      { type: 'h3', text: 'ConstrainedBox vs LimitedBox' },
      { type: 'p', text: 'Another useful distinction is between `ConstrainedBox` and `LimitedBox`.' },
      { type: 'p', text: '`ConstrainedBox` adds constraints regardless of whether the incoming constraints are bounded or unbounded, subject to the constraints remaining valid.' },
      { type: 'p', text: '`LimitedBox`, on the other hand, applies its maximum dimensions when it receives unbounded constraints.' },
      { type: 'p', text: 'Example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `UnconstrainedBox(
  child: LimitedBox(
    maxWidth: 100,
    child: Container(
      width: double.infinity,
      height: 100,
      color: Colors.red,
    ),
  ),
)`,
      },
      { type: 'p', text: 'Here, `LimitedBox` provides a finite maximum width when its incoming width constraint is unbounded.' },
      { type: 'p', text: 'This can prevent a child requesting infinite width from producing an invalid layout.' },

      { type: 'h2', text: '6. Understanding UnconstrainedBox and OverflowBox' },
      { type: 'p', text: 'Sometimes a widget needs to let its child operate with fewer restrictions.' },
      { type: 'p', text: 'Flutter provides widgets for these situations.' },

      { type: 'h3', text: 'UnconstrainedBox' },
      { type: 'p', text: 'An `UnconstrainedBox` allows its child to choose a size without the usual maximum constraints in the relevant dimensions.' },
      {
        type: 'code',
        lang: 'dart',
        code: `UnconstrainedBox(
  child: Container(
    width: 200,
    height: 100,
    color: Colors.red,
  ),
)`,
      },
      { type: 'p', text: "The `UnconstrainedBox` itself still has to respect its parent's constraints." },
      { type: 'p', text: 'However, its child can become larger than the space occupied by the `UnconstrainedBox`.' },
      { type: 'p', text: 'If the child becomes too large, Flutter can display an overflow warning.' },
      { type: 'p', text: 'An important limitation is that removing constraints does not mean infinite dimensions are valid.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `UnconstrainedBox(
  child: Container(
    width: double.infinity,
    height: 100,
  ),
)`,
      },
      { type: 'p', text: 'This can produce an error because the child has no finite width to resolve against.' },

      { type: 'h3', text: 'OverflowBox' },
      { type: 'p', text: '`OverflowBox` provides more explicit control over the constraints passed to its child.' },
      {
        type: 'code',
        lang: 'dart',
        code: `OverflowBox(
  minWidth: 0,
  minHeight: 0,
  maxWidth: double.infinity,
  maxHeight: double.infinity,
  child: Container(
    width: 400,
    height: 100,
    color: Colors.red,
  ),
)`,
      },
      { type: 'p', text: 'Unlike `UnconstrainedBox`, `OverflowBox` does not display the same overflow warning simply because its child exceeds the available space.' },
      { type: 'p', text: 'It allows the child to overflow while the parent maintains its own size.' },
      { type: 'p', text: 'However, this does not mean the entire child will necessarily be visible. Clipping and painting behavior still matter.' },
      { type: 'p', text: 'Use these widgets only when their behavior is actually required. They should not be used as general-purpose fixes for incorrectly designed layouts.' },

      { type: 'h2', text: '7. FittedBox: understanding constraints and scaling' },
      { type: 'p', text: '`FittedBox` is another widget that becomes much easier to understand when you know the constraint model.' },
      { type: 'p', text: 'Consider:' },
      {
        type: 'code',
        lang: 'dart',
        code: `FittedBox(child: Text('Some Example Text'))`,
      },
      { type: 'p', text: 'The `FittedBox` receives constraints from its parent.' },
      { type: 'p', text: 'It allows the text to determine its natural dimensions and then scales the text to fit the available space, according to its `fit` configuration.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `FittedBox(
  fit: BoxFit.contain,
  child: Text(
    'Flutter Layout',
    style: TextStyle(fontSize: 40),
  ),
)`,
      },
      { type: 'p', text: 'Now consider placing it inside a `Center`:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Center(
  child: FittedBox(
    child: Text('Some Example Text'),
  ),
)`,
      },
      { type: 'p', text: 'The behavior changes.' },
      { type: 'p', text: 'The `Center` allows the `FittedBox` to size itself to its child, up to the available screen dimensions.' },
      { type: 'p', text: 'If the text already fits, scaling may not be necessary.' },
      { type: 'p', text: 'If the text is too large, `FittedBox` can scale it down to fit.' },

      { type: 'h3', text: 'An important limitation' },
      { type: 'p', text: '`FittedBox` requires finite constraints to determine a meaningful scaling operation.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `FittedBox(
  child: Container(
    width: double.infinity,
    height: 20,
    color: Colors.red,
  ),
)`,
      },
      { type: 'p', text: 'This is problematic because the child has an infinite requested width, leaving no finite width from which to calculate the scaling.' },
      { type: 'p', text: 'Remember that `FittedBox` is a scaling widget, not a replacement for proper responsive layout.' },
      { type: 'p', text: 'If text should wrap naturally, allowing `Text` to receive a finite maximum width is often a better solution.' },

      { type: 'h2', text: '8. Row and Column: the most important practical application' },
      { type: 'p', text: 'If there is one area where understanding constraints becomes particularly important, it is `Row` and `Column`.' },
      { type: 'p', text: 'Both widgets are implementations of Flutter\u2019s flex layout system.' },
      {
        type: 'list',
        items: ['`Row` arranges children horizontally.', '`Column` arranges children vertically.'],
      },
      { type: 'p', text: 'Their behavior depends heavily on the constraints they receive.' },

      { type: 'h3', text: '8.1 Why does a Row overflow?' },
      { type: 'p', text: 'Consider:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Row(
  children: [
    Container(
      color: Colors.red,
      child: const Text(
        'This is a very long text that will not fit',
      ),
    ),
    Container(
      color: Colors.green,
      child: const Text('Goodbye'),
    ),
  ],
)`,
      },
      { type: 'p', text: 'A common assumption is that `Row` automatically divides the available width between its children.' },
      { type: 'p', text: 'It does not.' },
      { type: 'p', text: 'During its initial layout process, a `Row` generally lays out non-flex children with unbounded constraints along its main axis.' },
      { type: 'p', text: 'In this example, the first text widget can request its natural horizontal width.' },
      { type: 'p', text: 'The second child also requests the width it needs.' },
      { type: 'p', text: 'If the combined width exceeds the available width, the `Row` overflows.' },

      { type: 'h3', text: '8.2 How Expanded solves this problem' },
      { type: 'p', text: 'Now consider:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Row(
  children: [
    Expanded(
      child: Container(
        color: Colors.red,
        child: const Text(
          'This is a very long text that will not fit',
        ),
      ),
    ),
    Container(
      color: Colors.green,
      child: const Text('Goodbye'),
    ),
  ],
)`,
      },
      { type: 'p', text: '`Expanded` is a flex widget with a tight fit.' },
      { type: 'p', text: 'It tells the `Row` that its child should occupy a calculated portion of the remaining main-axis space.' },
      { type: 'p', text: 'Conceptually, the layout process is:' },
      {
        type: 'list',
        ordered: true,
        items: [
          'The `Row` receives a finite maximum width.',
          'It lays out non-flex children and determines how much width they consume.',
          'It calculates the remaining available width.',
          'It distributes that space among flex children according to their flex factors.',
          'It lays out the flex children using the allocated dimensions.',
        ],
      },
      { type: 'p', text: 'In this example, the `Expanded` child receives the remaining width after accounting for the `Goodbye` widget.' },
      { type: 'p', text: 'The text inside it now has a finite maximum width and can wrap onto multiple lines.' },

      { type: 'h3', text: '8.3 Expanded vs Flexible' },
      { type: 'p', text: 'Both widgets participate in flex layout, but their fitting behavior differs.' },
      { type: 'p', text: '`Expanded` uses `FlexFit.tight`. This means its child must fill the allocated space. `Flexible` defaults to `FlexFit.loose`.' },
      { type: 'p', text: 'This means its child can occupy less than the allocated space.' },
      { type: 'p', text: 'Example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Row(
  children: [
    Flexible(
      child: Container(
        color: Colors.red,
        child: const Text('Flexible content'),
      ),
    ),
    Expanded(
      child: Container(
        color: Colors.green,
        child: const Text('Expanded content'),
      ),
    ),
  ],
)`,
      },
      { type: 'p', text: 'The flexible child can choose a smaller size within its allocation, while the expanded child must fill its allocation.' },
      { type: 'p', text: 'Understanding this difference is important when designing layouts that need to adapt to different content lengths.' },

      { type: 'h2', text: '9. Why Expanded inside a scrollable Column throws an error' },
      { type: 'p', text: 'This is one of the most common Flutter layout errors.' },
      { type: 'p', text: 'Consider:' },
      {
        type: 'code',
        lang: 'dart',
        code: `SingleChildScrollView(
  child: Column(
    children: [
      const Text('Header'),
      Expanded(
        child: Container(
          color: Colors.red,
        ),
      ),
    ],
  ),
)`,
      },
      { type: 'p', text: 'You might expect `Expanded` to occupy the remaining vertical space.' },
      { type: 'p', text: 'But what exactly is the remaining space?' },
      { type: 'p', text: 'A vertically scrolling widget allows its child to extend vertically beyond the visible viewport.' },
      { type: 'p', text: 'Therefore, the `Column` can receive an unbounded maximum height in its main axis.' },
      { type: 'p', text: 'Conceptually:' },
      {
        type: 'code',
        lang: 'text',
        code: `Column constraints:
minHeight = 0
maxHeight = infinity`,
      },
      { type: 'p', text: 'Now remember what `Expanded` means.' },
      { type: 'p', text: 'It asks the flex parent to allocate a portion of the remaining main-axis space.' },
      { type: 'p', text: 'But the parent has no finite maximum height from which to calculate that remaining space.' },
      { type: 'p', text: 'There is no meaningful finite amount to divide.' },
      { type: 'p', text: 'This creates the familiar unbounded-height flex exception.' },

      { type: 'h3', text: 'How should you fix it?' },
      { type: 'p', text: 'The solution depends on the intended layout.' },
      { type: 'p', text: 'If the content should simply scroll, remove `Expanded`:' },
      {
        type: 'code',
        lang: 'dart',
        code: `SingleChildScrollView(
  child: Column(
    children: [
      const Text('Header'),
      Container(
        height: 300,
        color: Colors.red,
      ),
    ],
  ),
)`,
      },
      { type: 'p', text: 'If you want a screen with a fixed header and a scrollable content area, use a bounded layout:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Column(
  children: [
    const Text('Header'),
    Expanded(
      child: ListView(
        children: const [
          Text('Item 1'),
          Text('Item 2'),
          Text('Item 3'),
        ],
      ),
    ),
  ],
)`,
      },
      { type: 'p', text: 'In the second example, the outer `Column` receives bounded height from its parent. `Expanded` can therefore calculate the remaining height and allocate it to the `ListView`.' },
      { type: 'p', text: 'The distinction is not about which widget is better. It is about whether the flex parent has finite space to distribute.' },

      { type: 'h2', text: '10. The rendering architecture behind layout constraints' },
      { type: 'p', text: 'So far, we have discussed layout from the perspective of widgets.' },
      { type: 'p', text: 'But widgets themselves are not the objects that perform the actual layout calculations. Flutter\u2019s rendering architecture uses render objects.' },
      { type: 'p', text: 'For box-based layout, the important classes are:' },
      {
        type: 'list',
        items: ['`RenderObject`', '`RenderBox`', '`BoxConstraints`', '`RenderFlex`'],
      },

      { type: 'h3', text: 'What is RenderBox?' },
      { type: 'p', text: '`RenderBox` is the base class for render objects that use a two-dimensional box layout model. It participates in Flutter\u2019s layout and painting pipeline.' },
      { type: 'p', text: 'A `RenderBox` receives constraints from its parent and calculates a size that satisfies those constraints.' },
      { type: 'p', text: 'Conceptually, the layout process is:' },
      {
        type: 'code',
        lang: 'text',
        code: `Parent RenderObject
        |
        | passes BoxConstraints
        v
Child RenderBox
        |
        | performs layout
        v
Child determines Size
        |
        | reports size
        v
Parent positions child`,
      },
      { type: 'p', text: 'The parent then uses the child\u2019s dimensions to determine its own layout.' },

      { type: 'h3', text: 'How does Row connect to RenderFlex?' },
      { type: 'p', text: '`Row` and `Column` are widget-level configurations of the flex layout system.' },
      { type: 'p', text: 'Both ultimately create a `RenderFlex` render object.' },
      { type: 'p', text: 'You can investigate this yourself in the Flutter SDK.' },
      { type: 'p', text: 'In Android Studio or IntelliJ:' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Navigate to the `Column` class.',
          'Observe that it extends `Flex`.',
          'Navigate to `Flex`.',
          'Find its `createRenderObject()` implementation.',
          'Notice that it creates a `RenderFlex`.',
          'Navigate to `RenderFlex` and inspect its `performLayout()` method.',
        ],
      },
      { type: 'p', text: 'This is where the actual flex layout calculations happen.' },
      { type: 'p', text: 'It is a useful exercise because it connects the widget APIs you use every day with the underlying rendering implementation.' },

      { type: 'h3', text: 'Why does Flutter use this approach?' },
      { type: 'p', text: 'The constraint-based model allows layout to be calculated through a structured parent-to-child process.' },
      { type: 'p', text: 'A child does not need to know the entire screen hierarchy to determine its own size.' },
      { type: 'p', text: 'It only needs its incoming constraints and its own layout requirements.' },
      { type: 'p', text: 'This makes the layout system composable: individual widgets can implement their own sizing behavior while following the same underlying protocol.' },

      { type: 'h2', text: '11. A practical method for debugging layout problems' },
      { type: 'p', text: 'Instead of randomly adding `Center`, `Expanded`, or `SizedBox`, use a systematic approach.' },
      { type: 'p', text: 'Whenever a widget does not have the dimensions you expect, ask these questions:' },

      { type: 'h3', text: 'Step 1: Who is the parent?' },
      { type: 'p', text: 'Identify the immediate parent of the widget.' },
      { type: 'p', text: 'Remember that the immediate parent determines the constraints passed to the child.' },

      { type: 'h3', text: 'Step 2: What constraints does the parent provide?' },
      { type: 'p', text: 'Determine whether the constraints are:' },
      {
        type: 'list',
        items: ['Tight', 'Loose', 'Bounded', 'Unbounded'],
      },
      { type: 'p', text: 'Pay particular attention to the maximum width and height.' },

      { type: 'h3', text: 'Step 3: What does the child want to do?' },
      { type: 'p', text: 'Does it want to:' },
      {
        type: 'list',
        items: [
          'Occupy the maximum available space?',
          'Match its child\u2019s dimensions?',
          'Use a preferred or content-based size?',
          'Fill an allocated flex region?',
        ],
      },

      { type: 'h3', text: 'Step 4: Are the requested dimensions compatible with the constraints?' },
      { type: 'p', text: 'For example, a child requesting 100 pixels cannot become 100 pixels wide if its parent imposes a tight width of 300 pixels.' },

      { type: 'h3', text: 'Step 5: Is the main-axis constraint bounded?' },
      { type: 'p', text: 'This is especially important when working with `Row`, `Column`, `Expanded`, and `Flexible`.' },

      { type: 'h3', text: 'Step 6: Choose the widget that changes the constraints in the way you actually need.' },
      { type: 'p', text: 'Examples:' },
      {
        type: 'list',
        items: [
          'Use `Center` to loosen constraints and position a child.',
          'Use `ConstrainedBox` to impose additional limits.',
          'Use `SizedBox` to request specific dimensions.',
          'Use `Expanded` to occupy allocated flex space.',
          'Use `Flexible` when a child should be allowed to occupy less than its flex allocation.',
          'Use `UnconstrainedBox` when deliberately removing constraints is necessary.',
        ],
      },

      { type: 'h3', text: 'Inspecting constraints during development' },
      { type: 'p', text: 'You can also use Flutter\u2019s layout-related debugging facilities.' },
      { type: 'p', text: 'For example:' },
      {
        type: 'code',
        lang: 'dart',
        code: `LayoutBuilder(
  builder: (context, constraints) {
    debugPrint(
      'minWidth: \${constraints.minWidth}, '
      'maxWidth: \${constraints.maxWidth}, '
      'minHeight: \${constraints.minHeight}, '
      'maxHeight: \${constraints.maxHeight}',
    );

    return Container(
      width: 100,
      height: 100,
      color: Colors.red,
    );
  },
)`,
      },
      { type: 'p', text: '`LayoutBuilder` gives you access to the constraints available at its position in the layout tree.' },
      { type: 'p', text: 'This is particularly useful when investigating responsive layouts or understanding why a nested widget receives unexpected dimensions.' },
      { type: 'p', text: 'You can also enable Flutter\u2019s visual layout debugging tools, such as `debugPaintSizeEnabled`, to inspect widget boundaries and spacing.' },

      { type: 'h2', text: '12. Key takeaways' },
      { type: 'p', text: 'Understanding Flutter constraints changes how you approach UI development.' },
      { type: 'p', text: 'Instead of asking, \u201cWhich widget should I wrap this in?\u201d, you start asking, \u201cWhat constraints is this widget receiving, and how are those constraints affecting its size?\u201d' },
      { type: 'p', text: 'Here are the most important concepts to remember:' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Constraints flow from parent to child, sizes flow from child to parent, and parents determine child positions.',
          'A widget\u2019s requested width and height cannot override tight constraints imposed by its parent.',
          '`BoxConstraints` defines minimum and maximum width and height.',
          '`Center` can loosen constraints passed to its child while occupying the available space itself.',
          '`ConstrainedBox` adds restrictions; it does not override tighter constraints from ancestors.',
          '`Row` and `Column` use flex layout, and their behavior depends on whether the main-axis constraints are bounded.',
          '`Expanded` needs finite remaining space to distribute.',
          'Scrollable widgets commonly introduce unbounded constraints along their scrolling direction.',
          '`FittedBox` scales content; it does not replace proper constraint management.',
          'Understanding `RenderBox` and `RenderFlex` helps connect widget-level behavior to Flutter\u2019s rendering architecture.',
        ],
      },

      { type: 'h2', text: 'Conclusion' },
      { type: 'p', text: 'Flutter\u2019s layout system becomes much easier to reason about once you stop thinking of widgets as independent objects with fixed dimensions.' },
      { type: 'p', text: 'A widget\u2019s final size is the result of a negotiation between its own sizing preferences and the constraints imposed by its parent.' },
      { type: 'p', text: 'This is why the same `Container` can occupy an entire screen in one location and only 100 \u00d7 100 pixels in another.' },
      { type: 'p', text: 'The next time a Flutter layout behaves unexpectedly, don\u2019t immediately add another widget to fix it.' },
      { type: 'p', text: 'Trace the constraints from the parent to the child, understand what size the child wants, and determine whether that size is permitted.' },
      { type: 'p', text: 'Once you develop this habit, many seemingly complicated Flutter layout problems become predictable.' },
      { type: 'p', text: '**Remember: Constraints go down. Sizes go up. Parent sets position.**' },
    ],
  },

  {
    slug: 'on-device-llms-in-flutter',
    title: 'Understanding On-Device LLMs in Flutter: Flutter Edge AI and LiteRT-LM',
    subtitle:
      'A Flutter app can run a language model entirely on the user\u2019s device, with no server. The work is split across two packages: `flutter_edge_ai` gives your Dart code one API for models, chats, and responses, and `flutter_edge_ai_litertlm` supplies the native engine that actually runs the model.',
    tags: ['Flutter', 'Dart', 'AI', 'On-Device LLM'],
    excerpt:
      'How flutter_edge_ai and its LiteRT-LM engine split the work of running an LLM on a phone — model lifecycle, sessions and KV caches, the FFI boundary, and a minimal streaming chat screen.',
    repo: null,
    url: 'https://medium.com/@anjumarnab050/understanding-on-device-llms-in-flutter-flutter-edge-ai-and-litert-lm-11c43835821d',
    content: [
      { type: 'p', text: "A Flutter app can run a language model entirely on the user's device, with no server. The work is split across two packages: `flutter_edge_ai` gives your Dart code one API for models, chats, and responses, and `flutter_edge_ai_litertlm` supplies the native engine that actually runs the model." },

      { type: 'h2', text: 'Why on-device, and who does what' },
      { type: 'p', text: "On-device inference means the model's weights are stored on the phone or desktop and text is generated by the local CPU, GPU or NPU (a dedicated neural-processing chip). The upside is that prompts never leave the device, the app can work offline, and there is no per-token server bill. The costs are real too: model files are large, memory is limited, and speed depends on the user's hardware, so you use smaller models than a cloud API would." },
      { type: 'p', text: 'Two packages split the job. According to the [pub.dev page](https://pub.dev/packages/flutter_edge_ai), the core package registers no engine at all; you add the engine packages your app needs.' },
      { type: 'p', text: "The core package was previously published as `flutter_gemma`, and the docs stress that it never worked with Gemma alone. Other engines exist for MediaPipe (`.task` / `.bin`), llama.cpp (GGUF), ONNX, and OS-built-in models. This article covers only the LiteRT-LM path." },
      { type: 'p', text: 'Wiring them together takes a dependency pair and one call in `main()`:' },
      {
        type: 'code',
        lang: 'yaml',
        code: `dependencies:
  flutter_edge_ai: ^2.6.0
  flutter_edge_ai_litertlm: ^1.20.0`,
      },
      {
        type: 'code',
        lang: 'dart',
        code: `await FlutterEdgeAi.initialize(
  inferenceEngines: const [LiteRtLmEngine()],
);`,
      },

      { type: 'h2', text: 'flutter_edge_ai: the layer your app talks to' },
      { type: 'p', text: "The core package owns three responsibilities: the lifecycle of a model on the device, the conversations you hold with it, and the calls that move text in and out. It never runs a model itself; it hands the work to whichever registered engine matches the model's file type." },
      { type: 'h3', text: 'Model lifecycle' },
      { type: 'p', text: 'A model goes through four stages: install, load, use, unload.' },
      { type: 'p', text: '**Install:** Installing puts the model file on the device once; the docs say installed models survive restarts. There are two entry points. A catalog install pulls a known build, and your own file goes through `installModel`:' },
      {
        type: 'code',
        lang: 'dart',
        code: `await FlutterEdgeAi.installModelFromCatalog(LiteRtLmModels.gemma4E2bIt.generic)
    .withProgress((percent) => print('downloading: $percent%'))
    .install();`,
      },
      {
        type: 'code',
        lang: 'dart',
        code: `await FlutterEdgeAi.installModel(
  modelType: ModelType.gemmaIt,
  fileType: ModelFileType.litertlm,
).fromNetwork(url).withProgress((progress) => print('Downloading: $progress%')).install();`,
      },
      { type: 'p', text: "**Load:** `getActiveModel` returns a model ready to use:" },
      {
        type: 'code',
        lang: 'dart',
        code: `final model = await FlutterEdgeAi.getActiveModel(maxTokens: 2048);`,
      },
      { type: 'p', text: 'Calling it again with the same active model and arguments returns the same model; different arguments build a new one and close the previous handle. With nothing installed, it throws `NoActiveModelError`. The `maxTokens` value is the whole context window (prompt, history and reply together), not the reply length, and `.litertlm` models need at least 1024. To keep several models loaded at once, the docs offer `FlutterEdgeAi.openModel(spec, ...)`, where your app owns and closes each one.' },
      { type: 'p', text: '**Unload:** `model.close()` releases the model, and `model.isClosed` reports the state. Loaded models hold a lot of memory, so close them when the screen or feature that needs them goes away.' },
      { type: 'h3', text: 'Sessions' },
      { type: 'p', text: 'A session is one ongoing conversation with a loaded model. It is what lets a second prompt ("make it shorter") refer to the first. In the current API, `openChat()` and `openSession()` each returns an independent conversation that you keep and close yourself. The older `createChat()` and `createSession()` are deprecated, scheduled for removal in 3.0.0, and share a single slot per model, so creating a new one replaces the previous.' },
      { type: 'p', text: "The docs describe `openSession()` as the session counterpart of `openChat()` but only show chat code. What a chat adds is visible in its members: `chat.fullHistory` and `chat.clearHistory(replayHistory: ...)`. In the predecessor package (`flutter_gemma`), a chat wrapped a lower-level session and kept the message history itself; I could not confirm that the 2.x internals are unchanged, so treat that layering as background rather than contract." },
      { type: 'p', text: 'How the context survives between turns depends on platform and backend. The docs describe two strategies:' },
      {
        type: 'list',
        items: [
          '**Native sessions** keep one native conversation and one KV cache each. The KV cache stores the attention keys and values for tokens the model has already processed, so it does not re-read the whole history on every turn. The docs list macOS CPU/Metal, Linux and Windows CPU and several Android NPUs here.',
          '**Virtual sessions** replay the full messages into one shared conversation. The docs list iOS and Linux Vulkan among these.',
        ],
      },
      { type: 'p', text: 'Native sessions use memory even while idle, so `getActiveModel` and `openModel` accept `maxConcurrentSessions` to cap them. You can persist a conversation with `MessageTranscriptCodec`, which encodes `chat.fullHistory` to JSON; on restore the model\u2019s context is rebuilt by replaying the messages, not loaded from a saved state.' },
      { type: 'h3', text: 'Inference API' },
      { type: 'p', text: 'Input is a `Message`, and output is a stream. Adding a message and asking for a reply are separate calls:' },
      {
        type: 'code',
        lang: 'dart',
        code: `final chat = await model.openChat();

await chat.addQueryChunk(
  Message.text(text: 'Explain quantum computing', isUser: true),
);

final reply = StringBuffer();
await for (final response in chat.generateChatResponseAsync()) {
  if (response is TextResponse) reply.write(response.token);
}`,
      },
      { type: 'p', text: 'Two details from the docs: `Message.isUser` defaults to `false`, so set it for user turns, and each streamed item can be a `TextResponse` whose `token` is the next piece of text (other response types exist, which is why the type check is there). Replies can also be capped with `openSession(maxOutputTokens: ...)`, and `ResponseFormat.jsonSchema` passed to `openChat(responseFormat: ...)` requests structured JSON output. I did not find a verified non-streaming call in the current docs, so this article sticks to the streaming one.' },

      { type: 'h2', text: 'flutter_edge_ai_litertlm: the engine underneath' },
      { type: 'p', text: "`flutter_edge_ai_litertlm` is the engine that runs `.litertlm` language models (it also runs some embedding models, which this article skips). It is opt-in: you add it only if you use those formats, and you register it with `LiteRtLmEngine()` at startup, as shown earlier. Three ideas explain what it does." },
      { type: 'h3', text: 'The LiteRT-LM runtime' },
      { type: 'p', text: "A runtime is the library that loads a model's weights into memory and executes its computation on the available hardware. A language model is a large set of numbers, and producing each word-piece (a token) means running them through many matrix multiplications. Dart has no kernels for that, so something native has to do it." },
      { type: 'p', text: "That something is LiteRT-LM, which Google's [overview](https://developers.google.com/edge/litert-lm/overview) calls the production-ready orchestration layer for running LLMs with LiteRT. It is open source, targets Android, iOS, web, desktop, and IoT, and lists CPU, GPU, and NPU backends depending on the platform. Google's own docs list Flutter as community-supported and point to this package family (under its old `flutter_gemma` name). I could not verify how LiteRT-LM structures its internals, so this article does not describe them." },
      { type: 'p', text: 'What the package docs do say is how it picks hardware. A generic model bundle tries the GPU first and falls back to the CPU. A bundle compiled for an NPU runs only on that NPU and is refused elsewhere. `LiteRtLmEngine(backendFallback: false)` makes a single attempt and throws `BackendInitException` if it fails.' },
      { type: 'h3', text: 'Dart FFI' },
      { type: 'p', text: "FFI stands for foreign function interface. Dart's `dart:ffi` library lets Dart code call C functions in a native shared library directly, with no platform channel in between. A method channel serializes a message and hands it to Kotlin or Swift, which then calls something else. FFI instead looks up a C symbol by name and calls it, passing numbers and pointers. This is a generic illustration with a made-up library, not code from the package:" },
      {
        type: 'code',
        lang: 'dart',
        code: `import 'dart:ffi';

typedef _AddNative = Int32 Function(Int32, Int32);
typedef _AddDart = int Function(int, int);

final lib = DynamicLibrary.open('libexample.so');
final add = lib.lookupFunction<_AddNative, _AddDart>('example_add');

print(add(2, 3)); // 5`,
      },
      { type: 'p', text: 'Per the package page, Android, iOS, macOS, Linux and Windows reach LiteRT-LM through `dart:ffi`. The package owns the shared native library, named `libLiteRtLm`, and a build hook (`hook/build.dart`) downloads a prebuilt copy at build time from a SHA256-verified GitHub release, currently LiteRT-LM v0.19.1. So you do not compile C++ yourself. (The core package\u2019s dependency list includes `hooks` and `code_assets`, which is Dart\u2019s build-hook machinery; the page does not use the phrase "native assets".) The LiteRT-LM project began shipping versioned C API shared-library prebuilts in v0.16, aimed at making language bindings easier, which fits this design, though the package page does not list which functions it binds.' },
      { type: 'p', text: 'Web is the exception. Browsers have no `dart:ffi`, so the web path is an early preview built on the `@litert-lm/core` JavaScript package and LiteRT.js.' },
      { type: 'h3', text: 'Native inference' },
      { type: 'p', text: 'The model computation runs in native code, not Dart, for three practical reasons. First, GPU and NPU access goes through OpenCL, Metal, Vulkan, DirectX 12, and vendor stacks that Dart cannot call without a native layer. Second, the runtime ships tuned kernels for the quantized weights that make a model fit in phone memory. Third, the weights live in native memory, away from the Dart heap and its garbage collector. These are general properties of on-device runtimes rather than claims from the package docs.' },
      { type: 'p', text: "Generation itself is a loop. The runtime converts text to token IDs, runs a prefill pass over the whole prompt (building the KV cache described earlier), then decodes one token at a time, each depending on the last, and converts tokens back to text. Every token costs a full pass through the model, which is why the API streams: you can show text as it appears instead of waiting for the whole reply. Dart's role is orchestration: it decides when to start, receives the results, and updates the UI. How the package schedules native work relative to the UI isolate is not described in the docs I read, so I make no claim there." },

      { type: 'h2', text: 'How it fits together: one prompt, end to end' },
      { type: 'p', text: 'The layers stack like this, from your widgets down to the file on disk:' },
      {
        type: 'code',
        lang: 'text',
        code: `Flutter UI (widgets, state)
   |  Message in, stream of TextResponse out
flutter_edge_ai (Dart): model handle, chat or session, history
   |  the engine registered for the model's file type
flutter_edge_ai_litertlm (Dart): LiteRtLmEngine
   |  dart:ffi calls
libLiteRtLm (native): LiteRT-LM runtime
   |  CPU, GPU or NPU
model weights (a .litertlm file on the device)`,
      },
      { type: 'p', text: 'Once per app run or install:' },
      {
        type: 'list',
        ordered: true,
        items: [
          '`main()` calls `FlutterEdgeAi.initialize(inferenceEngines: ...)`, which registers `LiteRtLmEngine`.',
          'The app installs the model with `fileType: ModelFileType.litertlm`. The file is stored on the device and survives restarts.',
          '`getActiveModel(maxTokens: ...)` loads it. The core hands the model to the engine that owns its file type, and the engine brings up the native runtime on a backend (GPU first, then CPU, for a generic bundle).',
        ],
      },
      { type: 'p', text: 'For every prompt:' },
      {
        type: 'list',
        ordered: true,
        items: [
          "A button press calls `chat.addQueryChunk(Message.text(text: ..., isUser: true))`. The conversation now holds the user's turn.",
          'The UI starts consuming `chat.generateChatResponseAsync()`. The core asks the engine to generate.',
          'The engine crosses into `libLiteRtLm` through `dart:ffi`.',
          'The native runtime tokenizes the prompt, prefills, and decodes token by token on the chosen backend. Depending on the platform, it either continues a native conversation with its KV cache or replays the messages into a shared one.',
          'Tokens travel back across the FFI boundary and arrive in Dart as `TextResponse` items on the stream.',
          'Your `await for` loop appends each `token` to state and calls `setState`, so the text grows on screen.',
          "When the stream ends, the turn is complete, and the chat's history (`chat.fullHistory`) is there for the next prompt.",
        ],
      },
      { type: 'p', text: "The package docs don't say how tokens physically cross the FFI boundary (callbacks, polling, or something else), so treat that step as a black box." },

      { type: 'h2', text: 'A practical example: a minimal chat screen' },
      { type: 'p', text: 'This screen installs a model, opens one chat, and streams each reply into the list. It uses only calls shown in the docs. I have not compiled it against the current release, and two details are assumptions: the `InferenceModel` type name appears in the engine package docs, but `InferenceChat` comes from the predecessor package\u2019s API reference, so check both against the current API reference.' },
      {
        type: 'code',
        lang: 'dart',
        code: `import 'package:flutter/material.dart';
import 'package:flutter_edge_ai/flutter_edge_ai.dart';
import 'package:flutter_edge_ai_litertlm/flutter_edge_ai_litertlm.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await FlutterEdgeAi.initialize(
    inferenceEngines: const [LiteRtLmEngine()],
  );
  runApp(const MaterialApp(home: ChatPage()));
}

class ChatPage extends StatefulWidget {
  const ChatPage({super.key});
  @override
  State<ChatPage> createState() => _ChatPageState();
}

class _ChatPageState extends State<ChatPage> {
  final _input = TextEditingController();
  final _messages = <({bool user, String text})>[];
  InferenceModel? _model;
  InferenceChat? _chat;
  String? _status = 'Preparing model...';
  bool _busy = false;

  @override
  void initState() {
    super.initState();
    _prepare();
  }

  Future<void> _prepare() async {
    try {
      // Install once per device. A real app should skip this when the model
      // is already installed; I did not verify an "is installed" query API.
      await FlutterEdgeAi.installModelFromCatalog(
        LiteRtLmModels.gemma4E2bIt.generic,
      ).withProgress((p) => setState(() => _status = 'Downloading: $p%')).install();

      final model = await FlutterEdgeAi.getActiveModel(maxTokens: 2048);
      final chat = await model.openChat();
      setState(() {
        _model = model;
        _chat = chat;
        _status = null;
      });
    } catch (e) {
      setState(() => _status = 'Failed to prepare model: $e');
    }
  }

  Future<void> _send() async {
    final chat = _chat;
    final text = _input.text.trim();
    if (chat == null || text.isEmpty || _busy) return;
    _input.clear();
    setState(() {
      _busy = true;
      _messages
        ..add((user: true, text: text))
        ..add((user: false, text: ''));
    });
    try {
      await chat.addQueryChunk(Message.text(text: text, isUser: true));
      await for (final response in chat.generateChatResponseAsync()) {
        if (response is TextResponse) {
          setState(() {
            final last = _messages.length - 1;
            _messages[last] = (user: false, text: _messages[last].text + response.token);
          });
        }
      }
    } finally {
      setState(() => _busy = false);
    }
  }

  @override
  void dispose() {
    _chat?.close();   // close what you opened, chat first
    _model?.close();  // then unload the model
    _input.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (_status != null) {
      return Scaffold(body: Center(child: Text(_status!)));
    }
    return Scaffold(
      appBar: AppBar(title: const Text('On-device chat')),
      body: Column(
        children: [
          Expanded(
            child: ListView(
              children: [
                for (final m in _messages)
                  ListTile(title: Text(m.text), subtitle: Text(m.user ? 'You' : 'Model')),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(8),
            child: Row(children: [
              Expanded(child: TextField(controller: _input, onSubmitted: (_) => _send())),
              IconButton(onPressed: _busy ? null : _send, icon: const Icon(Icons.send)),
            ]),
          ),
        ],
      ),
    );
  }
}`,
      },
      { type: 'p', text: 'Mapped back to the architecture:' },
      {
        type: 'list',
        items: [
          "`_prepare` is the model lifecycle: install, load, and open one chat, which is the session holding this screen's conversation.",
          '`_send` is the inference API: stage a user `Message`, then consume the stream of `TextResponse` tokens and rebuild as they arrive. Everything below that call (the engine, the FFI boundary, the native runtime) is invisible to the widget.',
          '`dispose` is the unload step. The docs say you close each chat or session you open, and `model.close()` unloads the model.',
        ],
      },
      { type: 'p', text: 'A few things to plan before shipping this pattern. Keep `maxTokens` in mind, because history counts against it. Add the `INTERNET` permission to the Android manifest for release builds if you download models, per the docs. And set the platform minimums from the table above, notably `minSdk 30` and `arm64-v8a` on Android. The predecessor package\u2019s API reference lists a stop method on its session type (`stopGeneration`), but I could not confirm an equivalent on the current chat handle, so this example does not include a stop button.' },

      { type: 'h2', text: 'Key takeaways' },
      { type: 'p', text: 'On-device LLMs in Flutter work because two packages cleanly divide the job. `flutter_edge_ai` is the layer your app talks to: it manages a model\u2019s lifecycle (install, load, use, unload), holds conversations in chats and sessions, and exposes an inference API where a `Message` goes in and a stream of `TextResponse` tokens comes out. `flutter_edge_ai_litertlm` is an opt-in engine that runs `.litertlm` models through the LiteRT-LM native runtime. You register it once with `LiteRtLmEngine()`, and the model\u2019s `fileType` decides which engine handles it, so set `ModelFileType.litertlm` when you install your own file.' },
      { type: 'p', text: 'The runtime is the native library that loads the model\u2019s weights and executes them on the CPU, GPU or NPU, work Dart cannot do itself. Dart FFI is the bridge: it lets Dart call that library\u2019s C functions directly, which is how the package reaches LiteRT-LM on Android, iOS, macOS, Linux and Windows (the web uses a separate, early-preview JavaScript path). Inside the runtime, generation is a loop that produces one token at a time, which is why responses stream and your UI can update as text arrives.' },
      { type: 'p', text: 'In practice, remember that `maxTokens` is the whole context window rather than the reply length, close every chat and model you open, and check platform minimums before shipping, notably `minSdk 30` and `arm64-v8a` on Android.' },
    ],
  },

  {
    slug: 'flutter-3-50-two-materials-problem',
    title: 'Flutter 3.50: Understanding the Two Material Widget Trees and How to Migrate',
    subtitle:
      'What broke when we moved two production apps to `material_ui`, and the small widgets that fixed it.',
    tags: ['Flutter', 'Dart', 'Migration', 'Material'],
    excerpt:
      'Flutter 3.50 deprecates flutter/material.dart in favor of material_ui — and plugins still on the old library quietly break Material.of(), ScaffoldMessenger.of(), and Theme.of(). The migration, and the two small bridge widgets that fixed our production apps.',
    repo: null,
    url: 'https://medium.com/@anjumarnab050/flutter-3-50-and-the-two-materials-problem-6a4443259e0f',
    content: [
      { type: 'h2', text: 'TL;DR' },
      { type: 'p', text: 'Flutter 3.50 deprecates `package:flutter/material.dart` and `package:flutter/cupertino.dart`.' },
      { type: 'p', text: "Material now lives in a separate package, `material_ui` and `cupertino_ui`. The official Dart fix migrates your imports in minutes. But it can't migrate every plugin you depend on. Any plugin that still imports the old library gets its widgets placed under ancestors from the new library, and `Material.of()` / `ScaffoldMessenger.of()` / `Theme.of()` quietly stop finding what they need." },
      { type: 'p', text: 'We hit this in a plain MaterialApp app and in a GetX app. Both fixes were small widgets. This post explains why they work.' },

      { type: 'h2', text: 'What Flutter 3.50 changed' },
      {
        type: 'list',
        items: [
          '`package:flutter/material.dart` is now annotated `@Deprecated` ("Use package:material_ui"). Same for cupertino.dart -> cupertino_ui.',
          'The deprecation is only an analyzer info, so the app still compiles.',
          '`material_ui` is not a re-export of the framework code. It is a decoupled copy that lives in flutter/packages.',
        ],
      },
      { type: 'p', text: '**Consequence:** `ThemeData` from material_ui and ThemeData from flutter/material are two different classes. So are Theme, Material, MaterialLocalizations, ScaffoldMessenger, InputDecoration, InkWell, and so on.' },
      { type: 'h3', text: 'Compile-time issue' },
      {
        type: 'code',
        lang: 'text',
        code: `The argument type 'ThemeData' can't be assigned to the parameter type 'ThemeData?'.
  — 'ThemeData' is from 'package:material_ui/src/theme_data.dart'
  — 'ThemeData' is from 'package:flutter/src/material/theme_data.dart'`,
      },
      { type: 'h3', text: 'Runtime issue (the dangerous one, because it compiles)' },
      {
        type: 'code',
        lang: 'text',
        code: `No Material widget found. TextField widgets require a Material widget ancestor.`,
      },

      { type: 'h2', text: 'The official migration (and what it does not cover)' },
      { type: 'p', text: 'Step 1, imports:' },
      {
        type: 'code',
        lang: 'shell',
        code: `flutter pub add material_ui cupertino_ui
dart fix --apply --code=migrate_design_widgets lib
dart fix --apply --code=migrate_design_widgets test`,
      },
      { type: 'p', text: 'Step 2, localizations. `GlobalMaterialLocalizations` now exists in BOTH flutter_localizations and material_ui, so importing both is an ambiguity error. Use the new one:' },
      {
        type: 'code',
        lang: 'dart',
        code: `MaterialApp(
  localizationsDelegates: [
    AppLocalization.delegate,
    ...GlobalMaterialLocalizations.delegates, // material + cupertino + widgets
  ],
)`,
      },
      { type: 'p', text: 'Step 3, plugins that still use the old library. This is where it gets interesting.' },

      { type: 'h3', text: 'What MaterialUiCompatibilityBridge actually does' },
      { type: 'p', text: '`material_ui` ships a temporary (itself deprecated) widget for legacy plugins:' },
      {
        type: 'code',
        lang: 'dart',
        code: `MaterialApp(
  builder: (context, child) {
    // ignore: deprecated_member_use
    return MaterialUiCompatibilityBridge(child: child!);
  },
)`,
      },
      { type: 'p', text: 'Reading its source (`lib/src/migration_utility.dart`), it is a StatelessWidget that does exactly two things:' },
      {
        type: 'list',
        items: [
          '**THEME:** reads the NEW theme with `modern.Theme.of(context)` and wraps the child in a LEGACY Theme built from it.',
          "**LOCALIZATIONS:** wraps the child in `Localizations.override(…)` with the legacy flutter_localizations delegates. Flutter merges these in front of the parent's delegates, so your own custom delegates still resolve below it.",
        ],
      },
      { type: 'p', text: 'What it does NOT provide, and this is the part that bit us: a legacy Material ancestor, and a legacy ScaffoldMessenger. The bridge is about Theme and Localizations. Nothing else.' },

      { type: 'h3', text: 'Why "No Material widget found" happens when both libraries are present' },
      { type: 'p', text: "Widgets like InkWell, TextField, IconButton, ListTile and OutlinedButton call a lookup that walks up the tree for a Material surface. In each library, that surface is that library's own Material widget, and the ink controller it exposes is a private type of that library." },
      { type: 'p', text: 'So: new Scaffold / new Dialog -> provides NEW Material. Old InkWell (inside a plugin) -> looks for OLD Material -> not found -> throws.' },
      { type: 'p', text: 'Before the migration, there was one Material, so an old plugin widget inside a Scaffold just worked. After that, the Scaffold is new, and the plugin widget is old.' },
      { type: 'p', text: "Nothing in the stack trace says 'you have two Material libraries'. You just get a red error box where your dialog or sheet should be." },

      { type: 'h3', text: 'Case 1: A plain MaterialApp app' },
      { type: 'p', text: 'Setup: root is a normal material_ui MaterialApp, bridge in the builder, all our screens use material_ui. The `country_code_picker` plugin (3.4.1) still imports the old library.' },
      { type: 'p', text: "**What broke**: Our sign-up screen has a phone number field with a country flag button. After upgrading to Flutter 3.50, tapping that flag opens the country picker, but instead of a list of countries, you get red error boxes. The console shows the same error twice: `No Material widget found`. It comes from the search `TextField` and from the `InkWell` in each country row. Both are old `Material` widgets, and they were sitting inside our new `Dialog`, which doesn\u2019t provide the `Material` ancestor they expect." },
      { type: 'p', text: "How we verified before fixing: a widget probe that pumps the plugin widget under the app's real setup and records what throws:" },
      {
        type: 'code',
        lang: 'dart',
        code: `testWidgets('country picker', (tester) async {
  await tester.pumpWidget(MaterialApp(
    localizationsDelegates: GlobalMaterialLocalizations.delegates,
    builder: (context, child) => MaterialUiCompatibilityBridge(child: child!),
    home: Scaffold(body: Center(child: CodePickerWidget(initialSelection: 'US'))),
  ));
  await tester.tap(find.byType(CodePickerWidget));
  await tester.pumpAndSettle();
  print(tester.takeException());   // before the fix: "No Material widget found"
});`,
      },
      { type: 'p', text: 'The fix is a widget that gives old widgets an old Material to find:' },
      {
        type: 'code',
        lang: 'dart',
        code: `import 'package:flutter/widgets.dart';
// ignore: deprecated_member_use
import 'package:flutter/material.dart' as legacy;

class LegacyMaterialScopeWidget extends StatelessWidget {
  const LegacyMaterialScopeWidget({super.key, required this.child});
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return legacy.Material(
      type: legacy.MaterialType.transparency,
      child: child,
    );
  }
}`,
      },
      { type: 'p', text: "Usage, wrapping only the plugin's widget and placing it INSIDE the Dialog:" },
      {
        type: 'code',
        lang: 'dart',
        code: `showDialog(
  context: context,
  builder: (context) => Center(
    child: Dialog(
      child: LegacyMaterialScopeWidget(
        child: SelectionDialog(...), // the plugin's widget
      ),
    ),
  ),
);`,
      },
      { type: 'p', text: "Why inside the Dialog and not at the app root? Ink effects (ripples) paint on the nearest Material's canvas. A root-level Material sits behind every opaque surface, so it paints the ripple and then hides it. Inside the Dialog, it paints above the dialog's background and stays visible." },
      { type: 'p', text: "Result: dialog opens, search filters, tapping 'Bangladesh' returns +880, zero exceptions. One wrapper fixed every screen that has a phone field, because they all share the widget." },
      { type: 'p', text: 'It is transparent: it draws nothing and changes no layout or colors. It only gives old widgets something to find. When the plugin migrates to material_ui, delete it.' },

      { type: 'h3', text: 'Case 2: A GetX app (the harder one)' },
      { type: 'p', text: "GetX's GetMaterialApp is built on the OLD MaterialApp. The GetX fork we use imports flutter/material.dart in about 20 of its own files. So here the ROOT of the app is old." },
      { type: 'p', text: '**Problem A:** the theme.' },
      {
        type: 'code',
        lang: 'dart',
        code: `GetMaterialApp(theme: modernThemeData) // compile error: legacy ThemeData expected`,
      },
      { type: 'p', text: "You cannot hand a material_ui ThemeData to GetMaterialApp. Our fix: don't pass it there. Put a new Theme in the builder instead, and let the bridge map it down for legacy plugins:" },
      {
        type: 'code',
        lang: 'dart',
        code: `GetMaterialApp(
  localizationsDelegates: GlobalMaterialLocalizations.delegates,
  builder: (context, child) => Theme(
    data: isDark ? dark : light,                    // NEW theme, added by us
    child: MaterialUiCompatibilityBridge(           // copies it to a legacy Theme
      child: MaterialBridgeWidget(child: child!),
    ),
  ),
)`,
      },
      { type: 'p', text: 'In a normal MaterialApp the new Theme comes for free from theme:, and the bridge just converts it. In GetMaterialApp there is no new Theme to convert, so we create it.' },
      { type: 'p', text: '**Problem B:** modern widgets inside GetX routes. Get.bottomSheet and Get.dialog build on the old BottomSheet / route, which provides only the OLD Material. Our own widgets are new. A new InkWell inside a GetX bottom sheet fails with "No Material widget found".' },
      { type: 'p', text: 'The visible symptom was strange:' },
      {
        type: 'code',
        lang: 'text',
        code: `A RenderFlex overflowed by 99663 pixels on the right.
  Row ordered_product_list_widget.dart:22`,
      },
      { type: 'p', text: "The real error was the first one in the log ('No Material widget found' on the close button's InkWell). An error widget replaced the failed widget, and the layout exploded. Fixing the Material removed the overflow too. Lesson: with cascading Flutter errors, always read the FIRST exception." },
      { type: 'p', text: 'We reproduced it with a throwaway test that mirrors the real builder and opens the sheet through Get.bottomSheet, then confirmed it was gone after the fix.' },
      { type: 'p', text: '**Problem C:** ScaffoldMessenger. Production log:' },
      {
        type: 'quote',
        text: 'Unhandled Exception: No ScaffoldMessenger widget found.\nNavigator widgets require a ScaffoldMessenger widget ancestor.',
      },
      { type: 'p', text: "Two helpers did `ScaffoldMessenger.of(Get.context!).showSnackBar(…)`, one for a connectivity banner and one for a download toast. Get.context is the Navigator's context and the root is an old MaterialApp, so the only messenger above it is the OLD one. The call asks for the NEW one and does not find it. It surfaced as an unhandled async error inside a connectivity listener, which is why it appeared after unrelated API logs." },
      { type: 'p', text: '**Problem D:** MaterialLocalizations. Modern widgets (AppBar, date pickers) need the NEW MaterialLocalizations. GetMaterialApp only adds the old default, so we explicitly pass `localizationsDelegates: GlobalMaterialLocalizations.delegates` (new).' },
      { type: 'p', text: 'One widget fixes B and C and also covers old plugin widgets:' },
      {
        type: 'code',
        lang: 'dart',
        code: `class MaterialBridgeWidget extends StatelessWidget {
  const MaterialBridgeWidget({super.key, required this.child});
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return ScaffoldMessenger(                          // NEW messenger
      child: legacy.Material(                          // OLD Material for legacy widgets
        type: legacy.MaterialType.transparency,
        child: Material(                               // NEW Material for our widgets
          type: MaterialType.transparency,
          child: child,
        ),
      ),
    );
  }
}`,
      },
      { type: 'p', text: "(legacy is `import 'package:flutter/material.dart' as legacy`; Material and ScaffoldMessenger without a prefix are material_ui)" },
      { type: 'p', text: 'Because the messenger sits above the Navigator, `ScaffoldMessenger.of(Get.context!)` finds it, and SnackBars show on whichever new Scaffold is on screen. We also wrapped each GetX bottom sheet\u2019s content in its own transparent Material so the ripples are visible, for the same paint-order reason as in section 5.' },
      { type: 'p', text: 'We verified with a test mirroring the real builder (snackbar through Get.context, a Get.bottomSheet and a Get.dialog containing InkWell/TextField/TextButton): all pass, zero exceptions.' },

      { type: 'h3', text: 'Versions we used' },
      { type: 'p', text: 'Flutter 3.50.0 (Dart 3.14.0), material_ui 1.11.0, cupertino_ui 1.1.6, country_code_picker 3.4.1, flutter_localizations (SDK), Gradle 9.5.0, AGP 9.3.1, Kotlin 2.4.20.' },

      { type: 'h2', text: 'Key takeaway' },
      { type: 'p', text: "A deprecation that is only an 'info' can hide a runtime break. During the transition, you do not have one Material; you have two, and everything that looks up the tree (Theme, Material, ScaffoldMessenger, MaterialLocalizations) only sees its own copy. The fix is not clever: give each side the ancestors it expects, as close to the widgets that need them as you can, and delete the shims as plugins catch up." },
    ],
  },

  {
    slug: 'designsicle-figma-to-agent-over-mcp',
    title: 'Designsicle: How Design Context Travels From Figma to a Coding Agent Over MCP',
    subtitle:
      'A Figma plugin, a WebSocket relay, and a local MCP server — with the actual code that turns Copy link to selection into an exact spec your agent can build from.',
    tags: ['Figma', 'MCP', 'TypeScript', 'AI Tooling'],
    excerpt:
      "Ask a coding agent to build UI from a screenshot and it guesses — approximate colors, invented spacing. Designsicle hands over the design's real numbers over MCP.",
    repo: { label: 'Designsicle', url: 'https://github.com/anjumArnab/Designscile' },
    url: 'https://medium.com/@anjumarnab050/designsicle-how-design-context-travels-from-figma-to-a-coding-agent-over-mcp-1d47046b1232',
    content: [
      { type: 'h2', text: 'The Problem' },
      { type: 'p', text: "Ask a coding agent to build UI from a screenshot, and it guesses: approximate colors, spacing, invented font sizes, substituted icons. The agent isn't bad at UI — it never had the design's real numbers. So Designsicle's main feature is about handing those numbers over, exactly:" },
      {
        type: 'list',
        ordered: true,
        items: [
          'In Figma, right-click the frame > **Copy link to selection**',
          'Tell your agent: Build this component from scratch: https://www.figma.com/design/…?node-id=4368-321123',
          'The agent fetches the spec, downloads the real assets, and writes the code — listing anything it had to assume',
        ],
      },

      { type: 'h2', text: 'Capturing the context — inside the plugin' },

      { type: 'h3', text: 'The link names the node' },
      { type: 'p', text: 'The URL says `node-id=4368–321123`; the plugin API wants `4368:321123`. After normalization, the link resolves to a node — with one deliberate guard: the plugin reads only the file open in the Figma desktop app (no tokens, no REST), so a link into another file is an actionable error, never a silent spec of the wrong design.' },
      {
        type: 'code',
        lang: 'typescript',
        code: `// plugin/code.ts

async function resolveLinkRoot(link: string): Promise<RootResolution> {
  const parsed = parseFigmaLink(link); // node-id=4368-321123 > "4368:321123"

  if (parsed.nodeId === null) {
    return { ok: false, error: "The link carries no node id…" };
  }

  const openKey = openFileKey();

  if (
    parsed.fileKey !== null &&
    openKey !== null &&
    parsed.fileKey !== openKey
  ) {
    return {
      ok: false,
      error: "The link points at a different file than the one open…",
    };
  }

  const node = await findNodeById(parsed.nodeId); // loads other pages if needed

  return node === null
    ? { ok: false, error: "No node with id …" } : { ok: true, root: node };
}`,
      },

      { type: 'h3', text: 'One node, one line' },
      { type: 'p', text: 'Extraction walks the tree. Each node becomes one of four line types (CONTAINER, TEXT, IMAGE, ICON); images and icons are leaves. A wrapper that adds nothing but nesting collapses into its child. A frame with no auto layout gets its flow **inferred** from geometry — children queuing along one axis without overlap are a Column/Row with gaps, not raw coordinates.' },
      {
        type: 'code',
        lang: 'typescript',
        code: `// plugin/code.ts - one node becomes one spec line; children recurse.

async function extractNode(
  node: SceneNode,
  depth: number,
  isRoot: boolean,
  suffix: string | null,
  needsBox: boolean
): Promise<string[]> {
  if (!isVisible(node)) return [];

  if (node.type === "TEXT") {
    return [await textLine(node, depth, needsBox)];
  }

  if (isImageElement(node)) {
    return [await imageLine(node, depth)]; // IMAGE: …, id 1:23
  }

  if (isIconElement(node)) {
    return [await iconLine(node, depth)]; // ICON: …, id 12:34
  }

  const children = visibleChildren(node);

  // Collapse wrappers that add nothing.
  if (!isRoot && (await isCollapsibleWrapper(node))) {
    return extractNode(children[0], depth, false, suffix, needsBox);
  }

  // No auto layout? Infer Column/Row + per-child gaps from the geometry,
  // or fall back to an honest Stack with raw coordinates.
  const plan = isFlexContainer(node) ? null : planStack(node, children);

  const lines = [
    await containerLine(node, depth, children, plan, needsBox)
  ];

  const order = plan === null ? children : plan.order; // visual order, not z-order

  for (let i = 0; i < order.length; i++) {
    const childLines = await extractNode(
      order[i],
      depth + 1,
      false,
      plan === null ? null : plan.suffixes[i], // "at 24, gap 4" for stacks
      plan === null ? false : plan.childrenNeedBox
    );

    lines.push(...childLines);
  }

  return lines;
}`,
      },

      { type: 'h3', text: 'Defaults pruned, tokens preferred' },
      { type: 'p', text: "Every property descriptor returns *null* for a Figma default. And where a Figma **variable** is bound, the spec emits the variable's *name* instead of the raw value — so generated code lands in your design system, not in magic numbers." },
      {
        type: 'code',
        lang: 'typescript',
        code: `async function measurement(
  node: SceneNode,
  field: string,
  raw: number
): Promise<string> {
  const name = await boundVariableName(node, field); // e.g. "brand/primary"

  return name === null ? num(raw) : name; // token first, number as fallback
}

// Descriptors null-out Figma defaults - "radius 0" never appears in a spec.
return radius > 0 ? "radius " + num(radius) : null;`,
      },

      { type: 'h3', text: 'Passing it over MCP' },
      { type: 'p', text: "A Figma plugin can't be connected to — it can only dial out. And the plugin's sandbox has no sockets (the iframe does, but no node access). So the MCP server hosts the WebSocket, the plugin's iframe dials out to it and retries every 2 seconds, and the server stays deliberately dumb: it knows nothing about designs and nothing about your code. It relays, and it assembles prompts." },
      {
        type: 'quote',
        text: "Agent ──stdio/MCP -> MCP server ──WebSocket :3055 -> Plugin iframe ──postMessage -> Plugin sandbox\n(your code) (relay only) (dials out) (ui.html) (code.ts — reads nodes)",
      },
      { type: 'p', text: 'The iframe just forwards between socket and sandbox, keeping the request *id* intact — that *id* is what stops overlapping tool calls from crossing wires:' },
      {
        type: 'code',
        lang: 'javascript',
        code: `// plugin/ui.html - sockets, but no node access: forward.

if (message.type === "get_spec") {
  parent.postMessage(
    {
      pluginMessage: {
        type: "extract",
        requestId: message.id,
        link: message.link
      }
    },
    "*"
  );
}`,
      },
      { type: 'p', text: 'On the server, a tool call becomes a WebSocket request, correlated by id — never by arrival order:' },
      {
        type: 'code',
        lang: 'javascript',
        code: `// server/index.js

function requestFromPlugin(kind, extra) {
  return new Promise((resolve, reject) => {
    if (!isPluginConnected()) {
      return reject(new Error(notConnectedMessage()));
    }

    const id = nextRequestId++;

    const timer = setTimeout(() => {
      pending.delete(id);

      reject(
        new Error("The Designsicle plugin did not respond in time…")
      );
    }, timeoutMs); // 10s for selections, 30s for links and asset sweeps

    pending.set(id, {
      resolve,
      reject,
      timer,
      socket: pluginSocket
    });

    pluginSocket.send(
      JSON.stringify(Object.assign({ type: kind, id }, extra))
    );
  });
}`,
      },
      { type: 'p', text: 'The MCP surface is four tools — `get_selection_spec`, `get_component_image` (a JPEG render, for visually ambiguous layouts), `download_assets` (icons as SVG file contents, images as base64 PNG, addressed by the IDs the spec already gave the agent), and `check_figma_connection`. Descriptions are written for the agent: when to call, how to pick the mode, and that a link must point into the open file. In an MCP world, a tool description is a prompt.' },
      {
        type: 'code',
        lang: 'javascript',
        code: `// server/index.js

server.registerTool(
  "get_selection_spec",
  {
    description:
      "Fetches the design spec for the user's CURRENT Figma selection - or for any " +
      "node they linked - and returns ready-to-follow implementation instructions…",

    inputSchema: {
      mode: z.enum(["redesign", "create"]).optional(),
      target_file: z.string().optional(),
      link: z.string().optional() // the "Copy link to selection" URL
    }
  },
  async (args) => {
    const result = await requestFromPlugin("get_spec", {
      link: args.link
    });

    if (result.ok !== true) {
      return selectionFailure(result);
    }

    const prompt =
      args.mode === "create"
        ? assembleCreatePrompt(result, args.link) : assembleRedesignPrompt(result, args.target_file, args.link);

    return {
      content: [
        {
          type: "text",
          text: prompt
        }
      ]
    };
  }
);`,
      },

      { type: 'h3', text: 'The spec is only half the payload' },
      { type: 'p', text: 'The server never returns the bare spec — it returns spec and instructions, because intent is what turns data into behaviour:' },
      {
        type: 'code',
        lang: 'javascript',
        code: `// server/index.js

function assembleRedesignPrompt(result, targetFile, link) {
  return \`MODE: REDESIGN

TARGET FILE: \${targetFile ?? "not specified - ask the user first"}

FIGMA NODE: \${result.componentName}

UPDATED DESIGN SPEC:

\${result.spec}

INSTRUCTIONS:

1. Read the target file first. Preserve its existing public API - constructor
   parameters, callbacks, state - unless the design clearly requires a change.

2. BUILD sections with no data source using placeholders so they render, then
   explicitly list every placeholder at the end of your response.

3. Derive structure and styling from the spec only. Do NOT invent behaviour,
   navigation, or data-fetching that is not already present.\`;
}`,
      },
      { type: 'p', text: "Create mode differs where it should: follow the codebase's conventions, expose the design's data as constructor parameters. Both modes force the same discipline — list every placeholder you introduced. An agent that fills a ratings row with plausible numbers silently has fabricated content; a tool that silently fabricates is untrustworthy." },

      { type: 'h2', text: 'Try it' },
      {
        type: 'code',
        lang: 'shell',
        code: `cd plugin && npm install && npm run build  # code.js is compiled from code.ts

cd ../server && npm install`,
      },
      { type: 'p', text: "Import *plugin/manifest.json* in the Figma desktop app (the browser can't reach localhost), then let your agent own the server:" },
      {
        type: 'code',
        lang: 'shell',
        code: `opencode mcp add designsicle -- node /absolute/path/to/designsicle/server/index.js`,
      },
      { type: 'p', text: '**Honest limits:** the linked file must be open, plugins need edit access, auto layout produces far better output than inferred absolute positioning, and image/icon detection is heuristic (tunable constants at the top of *code.ts*).' },

      { type: 'h2', text: 'The takeaway' },
      { type: 'p', text: 'The pattern generalizes beyond Figma: **expose the document, not a screenshot**; **prune to what changes behaviour**; **keep knowledge where it lives** — design knowledge in the plugin, code knowledge in the agent, the MCP server in the middle knowing neither; and **ship instructions with the data**, including the demand that the agent confess its assumptions. Copying a link is the smallest gesture a designer can make — with the right plumbing behind it, it\u2019s the most complete handoff they\u2019ll ever give an agent.' },
      { type: 'p', text: 'Source code: [Designsicle](https://github.com/anjumArnab/Designscile)' },
    ],
  },

  {
    slug: 'reading-android-network-usage-in-flutter',
    title: 'Reading Android Network Usage in Flutter with Platform Channels',
    subtitle:
      "How to call Android's NetworkStatsManager from Dart using a MethodChannel, with the permission flow, the gotchas, and a per-app version.",
    tags: ['Flutter', 'Kotlin', 'Platform Channels', 'Android'],
    excerpt:
      'Some Android features have no pub.dev package — data-usage stats are one of them. Reading NetworkStatsManager from Dart through a MethodChannel: the permission flow, the Kotlin side, and the gotchas.',
    repo: { label: 'Ping-Thing', url: 'https://github.com/anjumArnab/Ping-Thing' },
    url: 'https://medium.com/@anjumarnab050/reading-android-network-usage-in-flutter-with-platform-channels-cbd88aab5184',
    content: [
      { type: 'p', text: 'Flutter covers most of what an app needs, but some Android features have no pub.dev package, or the package is outdated. Data usage statistics are one of them. When that happens, you write a small piece of native code and talk to it through a **platform channel**.' },
      { type: 'p', text: 'In this post, I walk through a real example: a Flutter app that reads how many bytes the device has sent and received over mobile data and Wi-Fi. I cover the architecture, each Kotlin function, and the required permission.' },

      { type: 'h2', text: 'The architecture' },
      { type: 'quote', text: 'Flutter UI > NetworkService (Dart) > MethodChannel > MainActivity (Kotlin) > Android system APIs' },
      { type: 'p', text: "Dart sends a named message over a `MethodChannel`. Kotlin receives it, calls Android's `NetworkStatsManager`, and sends the result back. Both sides must use the same channel name:" },
      {
        type: 'code',
        lang: 'kotlin',
        code: `private val CHANNEL = "com.example.ping_thing/network_stats"`,
      },
      {
        type: 'code',
        lang: 'dart',
        code: `static const MethodChannel _channel =
    MethodChannel('com.example.ping_thing/network_stats');`,
      },
      { type: 'p', text: 'If the strings differ by even one character, you get a `MissingPluginException`.' },

      { type: 'h2', text: 'Step 1: Registering the handler in Kotlin' },
      { type: 'p', text: 'The handler lives in `configureFlutterEngine`, which runs when the Flutter engine attaches to the activity:' },
      {
        type: 'code',
        lang: 'kotlin',
        code: `override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
    super.configureFlutterEngine(flutterEngine)

    MethodChannel(flutterEngine.dartExecutor.binaryMessenger, CHANNEL)
        .setMethodCallHandler { call, result ->
            when (call.method) {
                "getNetworkStats" -> { /* check permission, fetch stats */ }
                "hasPermission" -> result.success(hasUsageStatsPermission())
                "requestPermission" -> {
                    openUsageAccessSettings()
                    result.success(null)
                }
                else -> result.notImplemented()
            }
        }
}`,
      },
      { type: 'p', text: 'The `when` block works as a router on `call.method`. Every branch must finish with exactly one of `success`, `error`, or `notImplemented`. If it doesn’t, the Dart `await` waits forever.' },

      { type: 'h2', text: 'Step 2: The special permission' },
      { type: 'p', text: 'Reading usage statistics requires `PACKAGE_USAGE_STATS`. This is not a normal runtime permission, so there is no dialog. The user has to enable your app manually under **Settings → Usage access**.' },
      { type: 'p', text: "First, declare it in `AndroidManifest.xml`. Without this, your app won't appear in the Usage access list:" },
      {
        type: 'code',
        lang: 'xml',
        code: `<uses-permission android:name="android.permission.PACKAGE_USAGE_STATS"
    tools:ignore="ProtectedPermissions" />`,
      },
      {
        type: 'code',
        lang: 'kotlin',
        code: `private fun hasUsageStatsPermission(): Boolean {
    val appOps = getSystemService(Context.APP_OPS_SERVICE) as AppOpsManager
    val mode = appOps.checkOpNoThrow(
        AppOpsManager.OPSTR_GET_USAGE_STATS,
        Process.myUid(),
        packageName
    )
    return mode == AppOpsManager.MODE_ALLOWED
}`,
      },
      { type: 'p', text: "Let's break this down for anyone new to native Android:" },
      {
        type: 'list',
        items: [
          "**getSystemService(…)** asks Android for a handle to one of its long-lived system services. It's defined on `Context`, and your activity inherits it.",
          '**Context.APP_OPS_SERVICE** is a string constant that identifies the App Ops service. Using the constant avoids typos.',
          '**as AppOpsManager** casts the generic result to the type we need.',
          '**AppOpsManager** tracks which sensitive operations each app can perform.',
          '**checkOpNoThrow** asks whether this app may perform the given operation. It takes the operation name, the app’s UID (a unique numeric ID that Android assigns to each installed app), and the package name. The “NoThrow” variant returns a mode instead of throwing a `SecurityException`.',
          '**MODE_ALLOWED** is one of several possible results (`MODE_IGNORED`, `MODE_ERRORED`, `MODE_DEFAULT`). Only `MODE_ALLOWED` means the user flipped the switch.',
        ],
      },
      { type: 'p', text: 'To send the user to the right settings screen:' },
      {
        type: 'code',
        lang: 'kotlin',
        code: `private fun openUsageAccessSettings() {
    startActivity(Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS))
}`,
      },
      { type: 'p', text: 'Android gives you no callback when the user returns, so you need to re-check on resume. More on that below.' },

      { type: 'h2', text: 'Step 3: Querying the stats' },
      {
        type: 'code',
        lang: 'kotlin',
        code: `private fun getNetworkStats(): Map<String, Long> {
    val statsManager =
        getSystemService(Context.NETWORK_STATS_SERVICE) as NetworkStatsManager

    val endTime = System.currentTimeMillis()
    val startTime = endTime - (30L * 24 * 60 * 60 * 1000)

    var mobileRx = 0L
    var mobileTx = 0L
    var wifiRx = 0L
    var wifiTx = 0L

    try {
        val bucket = statsManager.querySummaryForDevice(
            ConnectivityManager.TYPE_MOBILE, null, startTime, endTime
        )
        mobileRx = bucket.rxBytes
        mobileTx = bucket.txBytes
    } catch (e: Exception) {
        Log.e("NetworkStats", "Mobile query failed", e)
    }

    // same pattern for TYPE_WIFI ...

    return mapOf(
        "mobileRx" to mobileRx,
        "mobileTx" to mobileTx,
        "wifiRx" to wifiRx,
        "wifiTx" to wifiTx
    )
}`,
      },
      { type: 'p', text: 'A few details matter here:' },
      {
        type: 'list',
        items: [
          '**The 30L suffix.** 30 days in milliseconds is 2,592,000,000, which is larger than the maximum 32-bit Int (about 2.147 billion). Starting the chain with a Long literal forces the whole multiplication into 64-bit arithmetic. Without it, the value silently overflows.',
          '**Rx and Tx.** Rx means received (downloaded) bytes. Tx means transmitted (uploaded) bytes.',
          '**The null argument** is the subscriber ID, which identifies a SIM. Passing null means “don’t filter by SIM.”',
          '**The Bucket.** `querySummaryForDevice` returns one aggregated record covering the whole time window.',
          '**Two separate try/catch blocks.** If the mobile query fails (for example on a Wi-Fi-only tablet), the Wi-Fi query still runs.',
          '**mapOf and to.** “key” to value creates a pair, and `mapOf(…)` builds an immutable map. The standard message codec turns this into a Dart Map and each Long into a Dart int.',
        ],
      },

      { type: 'h2', text: 'Step 4: The Dart side' },
      {
        type: 'code',
        lang: 'dart',
        code: `Future<Map<String, dynamic>> getNetworkStats() async {
  try {
    final Map<dynamic, dynamic> result =
        await _channel.invokeMethod('getNetworkStats');
    return {
      'mobileRx': result['mobileRx'] ?? 0,
      'mobileTx': result['mobileTx'] ?? 0,
      'wifiRx': result['wifiRx'] ?? 0,
      'wifiTx': result['wifiTx'] ?? 0,
    };
  } on PlatformException catch (e) {
    throw Exception('Failed to get network stats: \${e.message}');
  }
}`,
      },
      { type: 'p', text: 'When Kotlin calls `result.error(…)`, Dart receives a `PlatformException`. The wrapper converts it into a plain `Exception`, so your UI needs its own try/catch around the call.' },

      { type: 'h2', text: 'Step 5: The Flutter UI' },
      { type: 'p', text: 'The home screen is a `StatefulWidget` that asks for permission when it needs to, loads the stats, and shows one of four states: loading, permission needed, error, or data. It also refetches automatically when the user comes back from Android Settings.' },

      { type: 'h3', text: 'State' },
      { type: 'p', text: 'Six fields drive the whole screen:' },
      {
        type: 'code',
        lang: 'dart',
        code: `class _PingThingHomeState extends State<PingThingHome>
    with WidgetsBindingObserver {
  final NetworkService _networkService = NetworkService();
  Map<String, dynamic>? _networkData;
  bool _isLoading = false;
  bool _needsPermission = false;
  bool _returningFromPermissionSettings = false;
  String? _errorMessage;`,
      },
      { type: 'p', text: '`_networkData` is nullable because nothing has loaded yet. `_returningFromPermissionSettings` is a flag that matters in the next step.' },

      { type: 'h3', text: 'Reacting to the user coming back from Settings' },
      { type: 'p', text: 'Android sends no callback when the user toggles Usage access and returns. So the widget listens to the app lifecycle with `WidgetsBindingObserver`:' },
      {
        type: 'code',
        lang: 'dart',
        code: `@override
void initState() {
  super.initState();
  WidgetsBinding.instance.addObserver(this);
  _fetchNetworkStats();
}

@override
void dispose() {
  WidgetsBinding.instance.removeObserver(this);
  super.dispose();
}

@override
void didChangeAppLifecycleState(AppLifecycleState state) {
  if (state == AppLifecycleState.resumed &&
      _returningFromPermissionSettings) {
    _returningFromPermissionSettings = false;
    _fetchNetworkStats();
  }
}`,
      },
      { type: 'p', text: "The flag keeps this targeted. The app also resumes after a phone call or a notification shade pull, and you don't want to refetch every time. The flag is set only when the user taps the button that opens Settings, and it's cleared as soon as it triggers a reload." },

      { type: 'h3', text: 'Fetching: permission first, then data' },
      {
        type: 'code',
        lang: 'dart',
        code: `Future<void> _fetchNetworkStats() async {
  setState(() {
    _isLoading = true;
    _errorMessage = null;
    _needsPermission = false;
  });

  try {
    if (!await _networkService.hasPermission()) {
      if (!mounted) return;
      setState(() {
        _needsPermission = true;
        _isLoading = false;
      });
      return;
    }

    final data = await _networkService.getNetworkStats();
    if (!mounted) return;
    setState(() {
      _networkData = data;
      _isLoading = false;
    });
  } catch (e) {
    if (!mounted) return;
    setState(() {
      _errorMessage = e.toString();
      _isLoading = false;
    });
  }
}`,
      },
      { type: 'p', text: 'The order matters. The method resets the state flags, then calls `hasPermission()` over the channel. If permission is missing, it shows the permission prompt instead of calling `getNetworkStats()` and getting a `PERMISSION_DENIED` error. Every `await` is followed by `if (!mounted) return;`, because the widget may have been removed from the tree while the native call was running, and calling `setState` on a disposed widget throws.' },
      { type: 'p', text: 'The `catch` block is where the `Exception` thrown by `NetworkService` ends up. Its message goes into `_errorMessage` and is shown on screen.' },

      { type: 'h3', text: 'Opening the Usage access settings' },
      {
        type: 'code',
        lang: 'dart',
        code: `Future<void> _openUsageAccessSettings() async {
  try {
    _returningFromPermissionSettings = true;
    await _networkService.requestPermission();
  } catch (e) {
    _returningFromPermissionSettings = false;
    if (!mounted) return;
    setState(() {
      _errorMessage = e.toString();
    });
  }
}`,
      },
      { type: 'p', text: "The flag is raised before the channel call. If the call fails, the flag is lowered again, so a failed attempt can't trigger a stray reload later." },

      { type: 'h3', text: 'Making raw bytes readable' },
      { type: 'p', text: 'The native side returns plain byte counts, so the UI converts them:' },
      {
        type: 'code',
        lang: 'dart',
        code: `String _formatBytes(int bytes) {
  if (bytes < 1024) return '$bytes B';
  if (bytes < 1024 * 1024) return '\${(bytes / 1024).toStringAsFixed(2)} KB';
  if (bytes < 1024 * 1024 * 1024) {
    return '\${(bytes / (1024 * 1024)).toStringAsFixed(2)} MB';
  }
  return '\${(bytes / (1024 * 1024 * 1024)).toStringAsFixed(2)} GB';
}`,
      },

      { type: 'h2', text: 'Debugging what actually comes back' },
      { type: 'p', text: 'To see the map in Kotlin, log it with `android.util.Log`:' },
      {
        type: 'code',
        lang: 'kotlin',
        code: `import android.util.Log

val result = mapOf(
    "mobileRx" to mobileRx,
    "mobileTx" to mobileTx,
    "wifiRx" to wifiRx,
    "wifiTx" to wifiTx
)
Log.d("NetworkStats", "Stats map: $result")
return result`,
      },
      { type: 'p', text: "Filter the output with `adb logcat -s NetworkStats`, or type `NetworkStats` in Android Studio's Logcat filter. You should see `int` for every value. If you see all zeros, a query probably failed silently, so check Logcat for the stack trace." },

      { type: 'h2', text: 'Takeaways' },
      {
        type: 'list',
        items: [
          'A `MethodChannel` is just a named pipe with string method names. Keep the channel name identical on both sides.',
          'Always finish every handler branch with `success`, `error`, or `notImplemented`.',
          '`PACKAGE_USAGE_STATS` is a special permission: declare it in the manifest, send the user to Settings, and re-check on resume.',
          'Know which API you need. `querySummaryForDevice` is device-wide, while `queryDetailsForUid` is per-app.',
          'Never swallow native errors silently. Log them, and surface them to Dart.',
        ],
      },
      { type: 'p', text: "Once you've written your first channel, the pattern is the same for any native feature: define the contract, handle it in Kotlin, wrap it in a small Dart service, and handle the failure cases explicitly." },
      { type: 'p', text: 'Source code: [Ping-Thing](https://github.com/anjumArnab/Ping-Thing)' },
    ],
  },

  {
    slug: 'account-switching-like-a-pro',
    title: 'Account Switching Like a Pro: Understanding Firebase Custom Tokens and Their One-Hour Limit',
    subtitle:
      'What it takes to keep several Firebase accounts in one Flutter app, and where the custom token approach runs out.',
    tags: ['Flutter', 'Firebase', 'Auth', 'Node.js'],
    excerpt:
      'What it takes to keep several Firebase accounts in one Flutter app, and where the custom token approach runs out.',
    repo: { label: 'AuthSync', url: 'https://github.com/anjumArnab/AuthSync' },
    url: 'https://medium.com/@anjumarnab050/account-switching-like-a-pro-firebase-authentication-firebase-admin-sdk-cloud-functions-ed64b36b4054',
    content: [
      { type: 'h2', text: 'TL;DR' },
      { type: 'p', text: 'Firebase Authentication keeps one signed-in user per app instance. Signing in to a second account replaces the first.' },
      { type: 'p', text: 'To switch accounts without entering a password every time, we ask a small Node.js server to create a custom token for each account, store it securely, and sign in with it when the user switches.' },
      { type: 'p', text: 'It works, with one catch: a custom token expires after one hour. This post explains the flow and the limit.' },

      { type: 'h2', text: 'Why Firebase gives you only one account' },
      { type: 'p', text: '`FirebaseAuth.instance` has a single `currentUser`. There is no list of signed-in users and no switch method.' },
      { type: 'p', text: 'So an app that offers **Add another account** has to do two things itself:' },
      {
        type: 'list',
        items: [
          'Remember which accounts have been used on this device.',
          "Get back into any of them without the user's password.",
        ],
      },
      { type: 'p', text: 'Saving passwords on the device is not an option. A custom token is a better fit. It is a signed credential, created by the Firebase Admin SDK, that signs in one specific user through `signInWithCustomToken`.' },

      { type: 'h2', text: 'How the switch works' },
      { type: 'p', text: 'Three different tokens take part, and it helps to keep them apart:' },
      { type: 'p', text: '**ID token:** proves who the current user is. The app sends it to our server. It lasts one hour, and the Firebase SDK renews it.' },
      { type: 'p', text: '**Custom token:** created by our server for one user. The app can exchange it for a signed-in session. It lasts one hour.' },
      { type: 'p', text: '**Refresh token:** held by the Firebase SDK to keep the current session alive. Switching accounts replaces the session and this token with it.' },
      {
        type: 'code',
        lang: 'text',
        code: `App                          Our server                    Firebase
 |-- sign in ------------------------------------------------>|
 |<------------------------------------------------ ID token -|
 |-- uid + ID token ------------>|
 |                               |  verify the ID token
 |                               |  check that the uid matches
 |                               |  sign a custom token
 |<-------------- custom token --|
 |   save it in secure storage
 |
 |   later, when the user switches
 |-- signInWithCustomToken ---------------------------------->|
 |<----------------------------- new session for that user ---|`,
      },
      { type: 'p', text: 'Notice that the switch itself does not touch our server, as long as the saved token is still fresh.' },
      { type: 'p', text: 'The app is AuthSync, built with Flutter, provider, get_it, go_router, dio, and flutter_secure_storage. The server is a small Express app. The full source is here: [AuthSync](https://github.com/anjumArnab/AuthSync)' },

      { type: 'h2', text: 'The backend' },
      { type: 'p', text: 'Creating a custom token needs your service account key, which has admin access to your Firebase project. It belongs on a server and never inside the app.' },
      { type: 'p', text: 'The server is split into a few small files:' },
      {
        type: 'code',
        lang: 'text',
        code: `authsync-server/
  server.js
  src/
    app.js
    config/firebase.js
    middleware/verifyFirebaseToken.js
    middleware/errorHandlers.js
    routes/api.js
    routes/health.js`,
      },

      { type: 'h3', text: '1. Starting the Admin SDK' },
      { type: 'p', text: "`config/firebase.js` reads the service account from an environment variable, or from a local `serviceAccountKey.json` file that is kept out of git:" },
      {
        type: 'code',
        lang: 'javascript',
        code: `function initFirebase() {
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
    ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
    : require('../../serviceAccountKey.json');

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: process.env.FIREBASE_PROJECT_ID,
  });
}`,
      },
      { type: 'p', text: 'The key must come from the same Firebase project as the app. A custom token signed for a different project is rejected at sign-in.' },

      { type: 'h3', text: '2. Setting up the app' },
      { type: 'p', text: '`app.js` puts the safety layers in front of the routes:' },
      {
        type: 'code',
        lang: 'javascript',
        code: `const app = express();

app.use(helmet()); // security headers
app.use(cors(corsOptions())); // allowed browser origins
app.use(express.json({ limit: '10mb' }));

app.use(
  '/api/',
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // per IP per window
    message: 'Too many requests from this IP, please try again later.',
  })
);

app.use('/health', healthRoutes);
app.use('/api', apiRoutes);

app.use(notFound);
app.use(errorHandler);`,
      },
      { type: 'p', text: "`corsOptions` reads a comma-separated list from `CORS_ORIGINS`. If the list is empty, any origin is allowed during development and none in production. Native mobile apps send no Origin header, so CORS does not affect them." },

      { type: 'h3', text: '3. Verifying who is asking' },
      { type: 'p', text: 'Every `/api` request must carry the user\u2019s ID token in the Authorization header:' },
      {
        type: 'code',
        lang: 'javascript',
        code: `async function verifyFirebaseToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Missing or invalid authorization header',
    });
  }

  try {
    const idToken = authHeader.split('Bearer ')[1];
    req.user = await admin.auth().verifyIdToken(idToken);
    next();
  } catch (error) {
    console.error('Token verification error:', error);
    res.status(401).json({
      error: 'Unauthorized',
      message: 'Invalid or expired token',
    });
  }
}`,
      },
      { type: 'p', text: "`verifyIdToken` checks that the token was signed by Google, was issued for our project, and has not expired. If all of that holds, req.user contains the caller's decoded claims, including the `uid`. From here on, the server trusts req.user and not anything typed into the request body." },

      { type: 'h3', text: '4. Creating the custom token' },
      {
        type: 'code',
        lang: 'javascript',
        code: `router.use(verifyFirebaseToken);

router.post('/generateCustomToken', async (req, res) => {
  try {
    const { uid } = req.body;

    if (!uid) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'UID is required',
      });
    }

    // A user may only request a token for their own UID.
    if (req.user.uid !== uid) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'You do not have permission to request a custom token for this UID',
      });
    }

    const customToken = await admin.auth().createCustomToken(uid);

    // Log without exposing the token.
    console.log(\`Custom token generated for user: \${uid} at \${new Date().toISOString()}\`);

    res.json({
      success: true,
      customToken,
      expiresIn: '1h',
    });
  } catch (error) {
    console.error('Error generating custom token:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to generate custom token',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});`,
      },
      { type: 'p', text: "Why the UID check matters: without it, any signed-in user could request a token for somebody else's account and sign in as them." },

      { type: 'h2', text: 'What createCustomToken actually does' },
      { type: 'p', text: 'It builds a JWT and signs it with the private key from your service account. Decoded, the payload looks like this:' },
      {
        type: 'code',
        lang: 'json',
        code: `{
  "iss": "firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com",
  "sub": "firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com",
  "aud": "https://identitytoolkit.googleapis.com/google.identity.identitytoolkit.v1.IdentityToolkit",
  "uid": "the-user-uid",
  "iat": 1795000000,
  "exp": 1795003600
}`,
      },
      { type: 'p', text: '`uid` says who the token signs in. iat and exp are one hour apart. iss and sub name your service account.' },
      { type: 'p', text: 'When the app calls `signInWithCustomToken`, Firebase checks the signature against that service account. Only the holder of the private key can produce it, so Firebase accepts the `uid` inside and starts a session for that user.' },
      { type: 'p', text: 'That is also why the app can read the token but cannot change it. Editing the `uid` or the expiry breaks the signature.' },

      { type: 'h2', text: 'Saving the account' },
      { type: 'p', text: 'Right after sign-in, the app requests a token and builds a record for the account: UID, email, display name, photo, a label, the custom token, and when the account was added and last used.' },
      { type: 'p', text: 'All records are stored as one JSON list in `flutter_secure_storage`. A second key holds the UID of the active account. Saving an account that is already in the list updates it instead of adding a duplicate.' },
      { type: 'p', text: 'One detail: the request has to be made while that user is signed in, because the server only creates a token for the UID in the ID token. You cannot fetch a token for an account later from a different one.' },

      { type: 'h2', text: 'Switching' },
      { type: 'p', text: 'The accounts screen lists the saved accounts, most recently used first. When the user picks one, the app checks the token before using it. It reads the exp claim, without calling the server, and treats anything with less than five minutes left as expired.' },
      {
        type: 'code',
        lang: 'dart',
        code: `final account = await _storageService.getAccount(uid);
if (account == null) {
  return AccountSwitchResponse(result: AccountSwitchResult.userNotFound);
}

if (CustomTokenService.isTokenLikelyExpired(account.customToken)) {
  final refresh = await _refreshAccountToken(uid);
  if (refresh.result != AccountSwitchResult.success) return refresh;
}

final updated = await _storageService.getAccount(uid); // may have a new token
await _auth.signInWithCustomToken(updated!.customToken);
await _storageService.setActiveAccount(uid);`,
      },
      { type: 'p', text: 'Removing an account deletes its record and token from the device. The Firebase account itself is not touched.' },

      { type: 'h2', text: 'Where it stops working' },
      { type: 'p', text: 'A custom token is valid for one hour from the moment it is created. Signing in with it does not extend it.' },
      { type: 'p', text: 'Our refresh step signs in with the saved token and asks the server for a new one. That only works while the old token is still valid, which in practice means a switch made in its last five minutes. After the hour is over, there is nothing left to renew it with.' },
      { type: 'p', text: 'At that point, AuthSync shows a **Session Expired** dialog and asks for the password. That is fine for email accounts. Google, Facebook, and phone users may not have a password at all, so they should be sent back through their own sign-in method.' },
      { type: 'p', text: 'So this approach gives you quick switching during active use. It does not keep several accounts signed in for days.' },

      { type: 'h2', text: 'If you need switching that lasts' },
      { type: 'p', text: 'Two options go beyond what AuthSync does today.' },
      { type: 'p', text: 'Request a new custom token after every successful switch. The one-hour window then starts each time again, but an hour without switching to an account still expires its token.' },
      { type: 'p', text: 'Create a separate FirebaseApp instance for each account and use `FirebaseAuth.instance` with that app. Each instance keeps its own signed-in session, so switching means choosing which instance to use, with no custom token at all. The cost is that the rest of your app has to use the selected instance instead of `FirebaseAuth.instance`.' },

      { type: 'h2', text: 'Before you ship' },
      {
        type: 'list',
        items: [
          'Treat a custom token like a password. Keep it in secure storage and never log it.',
          'Keep the service account key out of the app and out of version control.',
          'Use HTTPS. Plain HTTP is only for local development.',
          'Consider `verifyIdToken(idToken, true)` on the server, so revoked sessions are rejected. Without that check, a stolen ID token can be traded for a new session.',
        ],
      },

      { type: 'h2', text: 'Key takeaway' },
      { type: 'p', text: 'A custom token is a short bridge between accounts, not a saved session. Your server signs it only after checking who is asking, and Firebase trusts it because of that signature. Use it for quick switching, save a new one every time the user signs in, and decide early what happens after the hour is up. If your users expect to stay signed in to every account, give each account its own FirebaseApp instance.' },
    ],
  },

  {
    slug: 'restful-api-integration-in-flutter-ep-01',
    title: 'Comprehensive Guide to RESTful API Integration in Flutter',
    subtitle: 'From HTTP basics to a reusable API client with typed errors.',
    tags: ['Flutter', 'Dart', 'REST API', 'dio'],
    excerpt: 'From HTTP basics to a reusable API client with typed errors.',
    repo: { label: 'AuthSync', url: 'https://github.com/anjumArnab/AuthSync' },
    url: 'https://medium.com/@anjumarnab050/comprehensive-guide-to-restful-api-integration-in-flutter-episode-01-ab625dc5c74b',
    content: [
      { type: 'h2', text: 'TL;DR' },
      { type: 'p', text: 'API integration is more than calling a URL. A request needs a base URL, headers, and a timeout, and the response can fail in several different ways.' },
      { type: 'p', text: 'In this guide, we handle all of that in one small class, `ApiClient`, built on dio. Every failure comes out as one type, `ApiException`. A service turns the JSON into Dart models, and the UI only deals with results.' },
      { type: 'p', text: 'All the code comes from [AuthSync](https://github.com/anjumArnab/AuthSync), a Flutter authentication app with a Node.js backend.' },

      { type: 'h2', text: 'What is an API' },
      { type: 'p', text: 'An API (Application Programming Interface) defines how one piece of software talks to another: what you can ask for, how to ask, and what comes back.' },
      { type: 'p', text: 'The Windows API lets applications talk to the operating system. Flutter\u2019s intl package offers an API for date formatting. Web services expose APIs over the network, and common styles are REST, SOAP, GraphQL, and WebSocket.' },

      { type: 'h2', text: 'What API integration means' },
      { type: 'p', text: 'API integration is connecting your app to an API so it can exchange data and use features you don\u2019t have to build yourself. Typical examples in Flutter are loading products from a store backend, signing users in through Firebase, and adding maps or payments.' },

      { type: 'h2', text: 'HTTP in practice' },
      { type: 'p', text: 'RESTful APIs are built on HTTP (Hypertext Transfer Protocol). A client sends a request; a server sends back a response.' },
      { type: 'p', text: 'HTTP is stateless. Each request stands on its own, so anything the server needs to know, such as who you are, travels with every request.' },
      { type: 'p', text: 'HTTP uses port 80. HTTPS, the encrypted version using TLS, uses port 443.' },
      { type: 'p', text: 'The methods map to the usual CRUD operations:' },
      {
        type: 'list',
        items: [
          '**POST** creates a resource, with the data in the request body.',
          '**GET** reads a resource without changing it.',
          '**PUT** replaces a resource.',
          '**PATCH** updates part of a resource.',
          '**DELETE** removes a resource.',
        ],
      },
      { type: 'p', text: 'Status codes tell you how it went:' },
      {
        type: 'list',
        items: [
          '**200 OK** and **201 Created** mean success.',
          '**400 Bad Request** means the request was invalid.',
          '**401 Unauthorized** means the server doesn\u2019t know who you are.',
          '**403 Forbidden** means it knows, and you are not allowed.',
          '**404 Not Found** means there is nothing at that address.',
          '**429 Too Many Requests** means you hit a rate limit.',
          '**500 Internal Server Error** means the server failed.',
        ],
      },
      { type: 'p', text: 'Headers carry extra information. Content-Type describes the data format, Authorization carries credentials, and Cache-Control guides caching.' },

      { type: 'h3', text: 'A request and its response' },
      { type: 'p', text: 'AuthSync asks its server for a Firebase custom token, which the app later uses to switch accounts. The request looks like this:' },
      {
        type: 'code',
        lang: 'http',
        code: `POST /api/generateCustomToken HTTP/1.1
Host: localhost:3000
Authorization: Bearer <Firebase ID token>
Content-Type: application/json

{"uid": "abc123"}`,
      },
      { type: 'p', text: 'And the server answers:' },
      {
        type: 'code',
        lang: 'http',
        code: `HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{"success": true, "customToken": "<token>", "expiresIn": "1h"}`,
      },
      { type: 'p', text: 'The method is POST because we send data in the body. The Authorization header proves who is asking. The 200 status says it worked, and the JSON body carries the result.' },

      { type: 'h3', text: 'Step 1, understand the API' },
      { type: 'p', text: 'Before writing code, read the documentation and note the base URL, endpoints, methods, parameters, authentication, and error format.' },
      { type: 'p', text: 'Our server has three endpoints:' },
      {
        type: 'list',
        items: [
          '`GET /health` checks that the server is running. No authentication.',
          '`POST /api/generateCustomToken` creates a custom token for your own account.',
          '`GET /api/userProfile/:uid` returns your user profile.',
        ],
      },
      { type: 'p', text: 'Both `/api` routes need a Firebase ID token, and errors come back in one shape:' },
      {
        type: 'quote',
        text: '{"error": "Unauthorized", "message": "Invalid or expired token"}',
      },
      { type: 'p', text: 'Keep these details in one file, so no URL is typed twice:' },
      {
        type: 'code',
        lang: 'dart',
        code: `class ApiConstants {
  ApiConstants._();

  /// Override at build time: \`--dart-define=API_BASE_URL=https://example.com\`
  static const String _envBaseUrl = String.fromEnvironment('API_BASE_URL');

  static String get baseUrl {
    if (_envBaseUrl.isNotEmpty) return _envBaseUrl;
    if (!kIsWeb && defaultTargetPlatform == TargetPlatform.android) {
      return 'http://10.0.2.2:3000';
    }
    return 'http://localhost:3000';
  }

  static const String healthPath = '/health';
  static const String generateCustomTokenPath = '/api/generateCustomToken';
  static String userProfilePath(String uid) =>
      '/api/userProfile/\${Uri.encodeComponent(uid)}';

  static const Duration requestTimeout = Duration(seconds: 30);
}`,
      },
      { type: 'p', text: 'Why 10.0.2.2? Inside the Android emulator, localhost means the emulator itself. 10.0.2.2 reaches your computer. Uri.encodeComponent keeps a value from breaking the path.' },

      { type: 'h3', text: 'Step 2, create the data models' },
      { type: 'p', text: 'A data model describes the JSON response as a Dart class. You get type safety, and the rest of the app never digs through maps.' },
      {
        type: 'code',
        lang: 'dart',
        code: `class CustomTokenResponse {
  final bool success;
  final String? customToken;
  final String? error;
  final String? message;

  CustomTokenResponse({
    required this.success,
    this.customToken,
    this.error,
    this.message,
  });

  factory CustomTokenResponse.fromJson(Map<String, dynamic> json) {
    return CustomTokenResponse(
      success: json['success'] ?? false,
      customToken: json['customToken'],
      error: json['error'],
      message: json['message'],
    );
  }
}`,
      },
      { type: 'p', text: 'One class covers success and failure, so the optional fields are nullable. success falls back to false, so a response without it is never treated as a success.' },
      { type: 'p', text: 'If the JSON contains nested objects, give each one its own class. If you send an object in a request, add a toJson method as well.' },

      { type: 'h3', text: 'Step 3, give errors a type' },
      { type: 'p', text: 'A request can time out, find no connection, be rejected, or return something that isn\u2019t JSON. If a service returns null for all of these, the UI cannot tell them apart.' },
      { type: 'p', text: 'So we describe each failure:' },
      {
        type: 'code',
        lang: 'dart',
        code: `enum ApiErrorType {
  timeout,
  noConnection,
  unauthorized,
  forbidden,
  badStatus,
  parse,
  unknown,
}

class ApiException implements Exception {
  final ApiErrorType type;
  final String message;
  final int? statusCode;

  /// Short error code from the server body (e.g. \`Unauthorized\`), if any.
  final String? error;

  const ApiException(
    this.type,
    this.message, {
    this.statusCode,
    this.error,
  });

  @override
  String toString() => 'ApiException($type, $statusCode): $message';
}`,
      },
      { type: 'p', text: 'type is for your code to make decisions. message, statusCode, and error keep the details for the user and the logs.' },

      { type: 'h3', text: 'Step 4, build the API client' },
      { type: 'p', text: '`ApiClient` is the only class that knows we use dio. It sets the shared options once:' },
      {
        type: 'code',
        lang: 'dart',
        code: `class ApiClient {
  final Dio _dio;

  ApiClient({
    required String baseUrl,
    Duration timeout = ApiConstants.requestTimeout,
    Map<String, String> defaultHeaders = const {
      'Content-Type': 'application/json',
    },
    Dio? dio,
  }) : _dio = dio ?? Dio() {
    _dio.options
      ..baseUrl = baseUrl
      ..connectTimeout = timeout
      ..receiveTimeout = timeout
      ..headers.addAll(defaultHeaders)
      // Read the raw body so JSON parsing and empty bodies behave the same
      // for every response.
      ..responseType = ResponseType.plain;
  }`,
      },
      { type: 'p', text: 'The optional dio parameter looks small, but it is what makes the class testable.' },
      { type: 'p', text: 'Each request method takes a path, and optionally a token, query parameters, and extra headers:' },
      {
        type: 'code',
        lang: 'dart',
        code: `  Future<dynamic> get(
    String path, {
    String? bearerToken,
    Map<String, dynamic>? queryParameters,
    Map<String, String>? headers,
  }) {
    return _send(
      () => _dio.get<String>(
        path,
        queryParameters: queryParameters,
        options: _options(bearerToken, headers),
      ),
    );
  }

  Future<dynamic> post(
    String path, {
    Object? body,
    String? bearerToken,
    Map<String, dynamic>? queryParameters,
    Map<String, String>? headers,
  }) {
    return _send(
      () => _dio.post<String>(
        path,
        data: body,
        queryParameters: queryParameters,
        options: _options(bearerToken, headers),
      ),
    );
  }

  Options _options(String? bearerToken, Map<String, String>? extra) {
    return Options(
      headers: {
        if (bearerToken != null) 'Authorization': 'Bearer $bearerToken',
        ...?extra,
      },
    );
  }`,
      },
      { type: 'p', text: 'Pass values through queryParameters instead of building the URL by hand, and dio encodes them for you. AuthSync only needs GET and POST. PUT, PATCH, and DELETE follow the same pattern.' },
      { type: 'p', text: 'Both methods go through `_send`, so sending, error handling, and JSON decoding live in one place:' },
      {
        type: 'code',
        lang: 'dart',
        code: `  Future<dynamic> _send(Future<Response<String>> Function() request) async {
    final Response<String> response;
    try {
      response = await request();
    } on DioException catch (e) {
      throw _mapException(e);
    } catch (e) {
      throw ApiException(ApiErrorType.unknown, e.toString());
    }

    final body = response.data;
    if (body == null || body.isEmpty) return null;
    try {
      return jsonDecode(body);
    } on FormatException catch (e) {
      throw ApiException(ApiErrorType.parse, e.message);
    }
  }`,
      },
      { type: 'p', text: 'An empty body becomes null. A body that isn\u2019t valid JSON becomes a parse error.' },

      { type: 'h2', text: 'Turning dio errors into API exceptions' },
      { type: 'p', text: 'dio reports failures as `DioException`. We translate each kind:' },
      {
        type: 'code',
        lang: 'dart',
        code: `  ApiException _mapException(DioException e) {
    switch (e.type) {
      case DioExceptionType.connectionTimeout:
      case DioExceptionType.sendTimeout:
      case DioExceptionType.receiveTimeout:
      case DioExceptionType.transformTimeout:
        return const ApiException(ApiErrorType.timeout, 'Request timed out');
      case DioExceptionType.badResponse:
        return _statusException(e.response!);
      case DioExceptionType.cancel:
      case DioExceptionType.badCertificate:
        return ApiException(ApiErrorType.unknown, e.message ?? e.type.name);
      case DioExceptionType.connectionError:
      case DioExceptionType.unknown:
        return ApiException(
          ApiErrorType.noConnection,
          e.message ?? e.error?.toString() ?? 'No connection',
        );
    }
  }`,
      },
      { type: 'p', text: 'When the server answers with an error status, we also read its error body:' },
      {
        type: 'code',
        lang: 'dart',
        code: `  ApiException _statusException(Response<dynamic> response) {
    String? error;
    String? message;
    try {
      final data = response.data;
      final body = data is String ? jsonDecode(data) : data;
      if (body is Map) {
        error = body['error']?.toString();
        message = body['message']?.toString();
      }
    } catch (_) {
      // Non-JSON error body; fall back to defaults.
    }

    final code = response.statusCode;
    final type = switch (code) {
      401 => ApiErrorType.unauthorized,
      403 => ApiErrorType.forbidden,
      _ => ApiErrorType.badStatus,
    };
    return ApiException(
      type,
      message ?? 'Unexpected status code',
      statusCode: code,
      error: error,
    );
  }

  void dispose() => _dio.close();
}`,
      },
      { type: 'p', text: 'The try block matters. Not every error response is JSON, and a broken error body should not hide the real status code.' },

      { type: 'h3', text: 'Step 5, write the API service' },
      { type: 'p', text: 'A service holds the calls for one feature. It uses `ApiClient` and returns models.' },
      {
        type: 'code',
        lang: 'dart',
        code: `Future<CustomTokenResponse> generateCustomToken(String uid) async {
  try {
    final idToken = await _freshIdToken();
    if (idToken == null) {
      return CustomTokenResponse(
        success: false,
        error: 'Unauthorized',
        message: 'User not authenticated',
      );
    }

    final data = await _api.post(
      ApiConstants.generateCustomTokenPath,
      body: {'uid': uid},
      bearerToken: idToken,
    );
    return CustomTokenResponse.fromJson(data as Map<String, dynamic>);
  } on ApiException catch (e) {
    return CustomTokenResponse(
      success: false,
      error: e.error ?? _errorLabel(e),
      message: e.message,
    );
  } catch (e) {
    return CustomTokenResponse(
      success: false,
      error: 'NetworkError',
      message: 'Network error: \${e.toString()}',
    );
  }
}`,
      },
      { type: 'p', text: '`_freshIdToken` asks Firebase for a new ID token before the call. The service never throws: callers get a response object and check success.' },
      { type: 'p', text: 'A GET request follows the same pattern:' },
      {
        type: 'code',
        lang: 'dart',
        code: `final data = await _api.get(
  ApiConstants.userProfilePath(uid),
  bearerToken: idToken,
);
return UserProfileResponse.fromJson(data as Map<String, dynamic>);`,
      },

      { type: 'h3', text: 'Step 6, wire it together' },
      { type: 'p', text: 'We create each object once with get_it and pass it to whoever needs it:' },
      {
        type: 'code',
        lang: 'dart',
        code: `sl.registerLazySingleton<ApiClient>(
  () => ApiClient(baseUrl: ApiConstants.baseUrl));

sl.registerLazySingleton<CustomTokenService>(
  () => CustomTokenService(apiClient: sl<ApiClient>()));`,
      },

      { type: 'h3', text: 'Step 7, connect it to the UI' },
      { type: 'p', text: 'The UI never calls the API directly. In AuthSync, the path looks like this:' },
      {
        type: 'quote',
        text: 'Page -> Provider -> AuthService -> MultiAccountManager\n-> CustomTokenService -> ApiClient -> Server',
      },
      { type: 'p', text: 'The manager checks the service response and turns a failure into a result the app understands:' },
      {
        type: 'code',
        lang: 'dart',
        code: `final tokenResponse = await _tokenService.generateCustomToken(uid);
if (!tokenResponse.success || tokenResponse.customToken == null) {
  return AccountSwitchResponse(
    result: AccountSwitchResult.networkError,
    message: 'Failed to refresh token: \${tokenResponse.message}',
  );
}`,
      },
      { type: 'p', text: 'The provider holds the loading state while the work runs:' },
      {
        type: 'code',
        lang: 'dart',
        code: `Future<ActionResult?> signInWithEmail(String email, String password) async {
  _isLoading = true;
  notify();
  try {
    final credential = await _authService.signInWithEmail(
      email: email,
      password: password,
    );
    return _welcome(credential);
  } catch (e) {
    return ActionResult.fromError(e);
  } finally {
    _isLoading = false;
    notify();
  }
}`,
      },
      { type: 'p', text: 'The finally block clears the loading state whether the call succeeds or fails. notify is a safe version of notifyListeners that does nothing after the screen is closed.' },
      { type: 'p', text: 'The page only reads that state and shows the result:' },
      {
        type: 'code',
        lang: 'dart',
        code: `final isLoading = context.watch<SignInProvider>().isLoading;

GradientButton(
  label: isLoading ? 'Signing In...' : 'Sign In',
  isEnabled: !isLoading,
  onTap: isLoading ? null : _signIn,
)`,
      },
      { type: 'p', text: 'Disabling the button while loading stops a double tap from sending the request twice.' },

      { type: 'h2', text: 'Testing without a server' },
      { type: 'p', text: 'Because `ApiClient` accepts a Dio instance, a test can replace the network with a fake adapter:' },
      {
        type: 'code',
        lang: 'dart',
        code: `class FakeAdapter implements HttpClientAdapter {
  final Future<ResponseBody> Function(RequestOptions options) handler;

  FakeAdapter(this.handler);

  @override
  Future<ResponseBody> fetch(
    RequestOptions options,
    Stream<Uint8List>? requestStream,
    Future<void>? cancelFuture,
  ) => handler(options);

  @override
  void close({bool force = false}) {}
}`,
      },
      {
        type: 'code',
        lang: 'dart',
        code: `ApiClient clientFor(Future<ResponseBody> Function(RequestOptions) handler) {
  final dio = Dio()..httpClientAdapter = FakeAdapter(handler);
  return ApiClient(baseUrl: 'http://test', dio: dio);
}`,
      },
      { type: 'p', text: 'Now every error path is easy to check:' },
      {
        type: 'code',
        lang: 'dart',
        code: `test('invalid JSON maps to parse error', () async {
  final api = clientFor((_) async => respond('not json', 200));
  expect(
    api.get('/x'),
    throwsA(isA<ApiException>()
        .having((e) => e.type, 'type', ApiErrorType.parse)),
  );
});`,
      },
      { type: 'p', text: 'respond is a small helper that builds a ResponseBody from a string and a status code.' },

      { type: 'h2', text: 'Best practices' },
      {
        type: 'list',
        items: [
          'Keep the base URL configurable. We pass it with `--dart-define` at build time.',
          'Never put real secrets in the app. Values built into an app can be extracted, so secret keys belong on the server.',
          'Use HTTPS in production.',
          'Always set a timeout.',
          'Never log tokens.',
          'Separate the API client, services, state, and UI.',
          'Cache responses that rarely change, with a package such as shared_preferences or hive.',
          'Retry only requests that are safe to repeat, and wait longer between attempts.',
          'Load large lists page by page.',
        ],
      },

      { type: 'h2', text: 'Common issues and troubleshooting' },
      {
        type: 'list',
        items: [
          'Connection fails on the Android emulator: use 10.0.2.2 instead of localhost.',
          'Connection fails on a real phone: pass your computer\u2019s network address with `--dart-define=API_BASE_URL`.',
          '401 Unauthorized: the token is missing, expired, or from a different project.',
          '403 Forbidden: you are signed in, but asking for something that belongs to someone else.',
          '404 Not Found: check the path.',
          '429 Too Many Requests: our server allows 100 /api requests per 15 minutes per IP.',
          'CORS error on Flutter web: the server has to allow your web app\u2019s origin.',
          'Parse errors: print the response body and compare it with your model. A server error page in HTML is a common cause.',
        ],
      },

      { type: 'h2', text: 'Key takeaway' },
      { type: 'p', text: 'Put the messy parts of networking in one place. Let `ApiClient` handle requests and turn every failure into an `ApiException`, let services turn JSON into models, and let the UI show loading, success, or error. When something changes, you will know exactly which file to open.' },
    ],
  },
]
