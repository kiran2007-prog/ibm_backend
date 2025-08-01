export default async function handler(req, res) {
  try {
    const { prompt } = req.body;

    const response = await fetch("https://us-south.ml.cloud.ibm.com/v1/generate", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + process.env.IBM_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model_id: "ibm/granite-13b-instruct",
        input: prompt,
        parameters: { max_new_tokens: 200 }
      }),
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
}
