import { useState } from "react";
import { useSearchParams, Navigate } from "react-router-dom";
import { Sparkles, WandSparkles } from "lucide-react";

import Navbar from "@/components/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { generateContent } from "../../services/content.service";

const validTypes = [
  "BLOG",
  "YOUTUBE_DESCRIPTION",
  "SOCIAL_CAPTION",
];

const contentTitles = {
  BLOG: "Blog Generator",
  YOUTUBE_DESCRIPTION: "YouTube Description Generator",
  SOCIAL_CAPTION: "Social Caption Generator",
};

const GenerateContent = ({ user, onLogout }) => {
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");

  const [formData, setFormData] = useState({
    topic: "",
    keywords: "",
    instructions: "",
  });

  const [loading, setLoading] = useState(false);

  if (!validTypes.includes(type)) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.topic.trim()) return;

  try {
    setLoading(true);

    const result = await generateContent({
      ...formData,
      type,
    });

    console.log(result.generatedContent);
  } catch (error) {
    console.error(
      error.response?.data?.message || "Content generation failed."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="flex h-screen flex-col bg-[#101916]">
      <Navbar user={user} onLogout={onLogout} />

      <main className="flex flex-1 items-center justify-center overflow-hidden px-4 py-4 sm:px-6">
        <div className="w-full max-w-3xl">
          <div className="mb-4">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1D3026]">
              <Sparkles className="h-5 w-5 text-[#79B99A]" />
            </div>

            <h1 className="text-xl font-bold text-[#E8EEE9] sm:text-2xl">
              {contentTitles[type]}
            </h1>

            <p className="mt-1 text-xs text-[#899B8E] sm:text-sm">
              Tell us what you want to create. We'll help turn your ideas
              into quality content.
            </p>
          </div>

          <Card className="border-[#29382F] bg-[#17221D] shadow-none">
            <CardContent className="p-4 sm:p-6">
              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Topic */}
                <div className="space-y-1.5">
                  <Label htmlFor="topic" className="text-[#E8EEE9]">
                    Topic <span className="text-[#79B99A]">*</span>
                  </Label>

                  <Input
                    id="topic"
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    placeholder="Enter your content topic..."
                    required
                    className="h-10 border-[#34473A] bg-[#111B15] text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                  />
                </div>

                {/* Keywords */}
                <div className="space-y-1.5">
                  <Label htmlFor="keywords" className="text-[#E8EEE9]">
                    Keywords
                    <span className="ml-2 text-xs text-[#718477]">
                      (Optional)
                    </span>
                  </Label>

                  <Input
                    id="keywords"
                    name="keywords"
                    value={formData.keywords}
                    onChange={handleChange}
                    placeholder="e.g. technology, AI, productivity..."
                    className="h-10 border-[#34473A] bg-[#111B15] text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                  />
                </div>

                {/* Instructions */}
                <div className="space-y-1.5">
                  <Label htmlFor="instructions" className="text-[#E8EEE9]">
                    Additional Instructions
                    <span className="ml-2 text-xs text-[#718477]">
                      (Optional)
                    </span>
                  </Label>

                  <Textarea
                    id="instructions"
                    name="instructions"
                    value={formData.instructions}
                    onChange={handleChange}
                    placeholder="Describe your preferred tone, style, audience, or any specific requirements..."
                    rows={3}
                    className="resize-none border-[#34473A] bg-[#111B15] text-[#E8EEE9] placeholder:text-[#718477] focus-visible:ring-[#65A987]"
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={loading || !formData.topic.trim()}
                  className="h-10 w-full bg-[#65A987] font-semibold text-[#101916] hover:bg-[#79B99A] disabled:opacity-50"
                >
                  {loading ? (
                    "Generating..."
                  ) : (
                    <>
                      <WandSparkles className="mr-2 h-4 w-4" />
                      Generate Content
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default GenerateContent;