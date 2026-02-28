import { type NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // 1. Récupérer les données du formulaire (contenant l'image)
    const formData = await req.formData();
    const file = formData.get("image");

    // Vérifier si un fichier est bien présent
    if (!file) {
      return NextResponse.json(
        { error: "Aucun fichier n'a été téléversé." },
        { status: 400 }
      );
    }

    // 2. Récupérer le token d'authentification de la requête initiale
    //    Ceci est crucial pour que le backend Laravel authentifie la requête.
    const token = req.headers.get("authorization");
    if (!token) {
      return NextResponse.json(
        { error: "Requête non authentifiée." },
        { status: 401 }
      );
    }

    // 3. Préparer les données à envoyer au backend Laravel
    const backendFormData = new FormData();
    backendFormData.append("image", file);

    // Définir l'URL du backend. Idéalement, elle proviendrait d'une variable d'environnement.
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000";

    // 4. Transférer la requête au backend Laravel
    const backendResponse = await fetch(`${backendUrl}/api/posts/image-upload`, {
      method: "POST",
      headers: {
        // Transmettre le token d'authentification
        Authorization: token,
        // L'en-tête 'Content-Type' est automatiquement défini en 'multipart/form-data' par fetch
        // lorsqu'un objet FormData est utilisé dans le corps de la requête.
      },
      body: backendFormData,
    });

    // 5. Analyser la réponse du backend et la retourner au client
    const data = await backendResponse.json();

    if (!backendResponse.ok) {
      // Si le backend retourne une erreur (ex: validation), la transmettre au client
      return NextResponse.json(data, { status: backendResponse.status });
    }

    // Si tout s'est bien passé, retourner la réponse du backend au client
    return NextResponse.json(data, { status: backendResponse.status });

  } catch (error) {
    console.error("Erreur lors du transfert de l'image vers le backend:", error);
    return NextResponse.json(
      { error: "Une erreur interne est survenue." },
      { status: 500 }
    );
  }
}
