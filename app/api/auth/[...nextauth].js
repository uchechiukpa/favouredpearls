import CredentialsProvider from "next-auth/providers/credentials";


providers: [
    CredentialsProvider({
        name: 'Credentials',
        credentials: {
          email  : { label: "Email", type: "text", placeholder: "joedeo@gmail.com" },
          password: { label: "Password", type: "password" }
        },
        async authorize(credentials, req){
            const res = await fetch("endpoint", {
                method: POST,
                body: JSON.stringify(credentials),
                headers: {
                  "Content-Type": "application/json"
                }
            })

            const user = await res.json();

            if (res.ok && user) {
                return user;
            } else {
                throw new Error('Invalid credentials');
                return null;
            }
        }

    })
]