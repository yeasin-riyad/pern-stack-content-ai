import Navbar from "@/components/Navbar";

import { Card, CardContent } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import {
  ArrowRight,
  FileText,
  Play,
  Film,
  Sparkles,
  PenLine,
  WandSparkles,
  Eye,
  Trash2,
  X,
  Copy,
  Check,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useEffect, useState } from "react";
import {
  Search,
  Clock,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { getMyContent, deleteMyContent } from "../../services/content.service";

const tools = [
  {
    title: "Blog Generator",
    description: "Create engaging, SEO-friendly blog articles with AI.",
    icon: FileText,
    type: "BLOG",
    label: "Long-form content",
  },
  {
    title: "YouTube Description",
    description: "Write compelling video descriptions that attract viewers.",
    icon: Play,
    type: "YOUTUBE_DESCRIPTION",
    label: "Video content",
  },
  {
    title: "Social Captions",
    description: "Generate creative captions for your social media posts.",
    icon: Film,
    type: "SOCIAL_CAPTION",
    label: "Social media",
  },
];

const Dashboard = ({ user, onLogout }) => {
  const [contents, setContents] = useState([]);
  const [pagination, setPagination] = useState({
    totalContents: 0,
    totalPages: 0,
    currentPage: 1,
    pageLimit: 6,
    hasNextPage: false,
    hasPrevPage: false,
  });

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("desc");

  const [loadingContents, setLoadingContents] = useState(true);
  const [contentError, setContentError] = useState("");
  const [selectedContent, setSelectedContent] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [contentToDelete, setContentToDelete] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selectedContent.content);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy content:", error);
    }
  };

  const fetchMyContents = async () => {
    try {
      setLoadingContents(true);
      setContentError("");

      const result = await getMyContent({
        page: pagination.currentPage,
        limit: pagination.pageLimit,
        search,
        type: typeFilter || undefined,
        sortBy: "createdAt",
        sortOrder,
      });

      setContents(result.contents);
      setPagination(result.pagination);
    } catch (error) {
      setContentError(
        error.response?.data?.message || "Failed to load your contents.",
      );
    } finally {
      setLoadingContents(false);
    }
  };

  const handleDelete = async () => {
    if (!contentToDelete) return;

    const id = contentToDelete;

    try {
      setDeletingId(id);
      setDeleteError("");

      await deleteMyContent(id);

      setSelectedContent((prev) => (prev?.id === id ? null : prev));

      setDeleteDialogOpen(false);
      setContentToDelete(null);

      if (contents.length === 1 && pagination.currentPage > 1) {
        setPagination((prev) => ({
          ...prev,
          currentPage: prev.currentPage - 1,
        }));
      } else {
        await fetchMyContents();
      }
    } catch (error) {
      setDeleteError(
        error.response?.data?.message || "Failed to delete content.",
      );
    } finally {
      setDeletingId(null);
    }
  };
  useEffect(() => {
    fetchMyContents();
  }, [pagination.currentPage, search, typeFilter, sortOrder]);

  return (
    <div className="min-h-screen bg-[#101916]">
      <Navbar user={user} onLogout={onLogout} />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <section className="relative mb-10 overflow-hidden rounded-2xl border border-[#29382F] bg-[#17221D] p-6 sm:p-8">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#65A987]/10 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#34473A] bg-[#111B15] px-3 py-1.5 text-xs font-medium text-[#79B99A]">
              <Sparkles className="h-3.5 w-3.5" />
              Your AI Content Studio
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#E8EEE9] sm:text-3xl">
              Welcome back, {user?.name?.split(" ")[0] || "Creator"}!
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#899B8E] sm:text-base">
              Ready to turn your ideas into amazing content? Choose a tool below
              and let AI help you create something great.
            </p>
          </div>
        </section>

        {/* Create Content Heading */}
        <section>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[#79B99A]">
                <WandSparkles className="h-5 w-5" />
                <span className="text-sm font-semibold">AI Writing Tools</span>
              </div>

              <h2 className="text-xl font-bold text-[#E8EEE9] sm:text-2xl">
                What would you like to create?
              </h2>

              <p className="mt-2 text-sm text-[#899B8E]">
                Select a content generator to get started.
              </p>
            </div>

            <div className="hidden items-center gap-2 text-sm text-[#718477] sm:flex">
              <PenLine className="h-4 w-4" />3 available tools
            </div>
          </div>

          {/* Tool Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map(({ title, description, icon: Icon, type, label }) => (
              <Link
                key={type}
                to={`/generate?type=${type}`}
                className="group block h-full"
              >
                <Card className="h-full border border-[#29382F] bg-[#17221D] shadow-none transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#65A987]/60 group-hover:bg-[#1B2921]">
                  <CardContent className="flex h-full flex-col p-6">
                    {/* Icon and Arrow */}
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#34473A] bg-[#1D3026] text-[#79B99A] transition-colors group-hover:bg-[#65A987] group-hover:text-[#101916]">
                        <Icon className="h-6 w-6" />
                      </div>

                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#34473A] text-[#899B8E] transition-all group-hover:border-[#65A987] group-hover:bg-[#65A987] group-hover:text-[#101916]">
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:-rotate-45" />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="mb-3">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#79B99A]">
                        {label}
                      </span>

                      <h3 className="mt-2 text-lg font-semibold text-[#E8EEE9]">
                        {title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#899B8E]">
                        {description}
                      </p>
                    </div>

                    {/* Bottom Action */}
                    <div className="mt-auto border-t border-[#29382F] pt-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-[#79B99A]">
                        Start creating
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom Info */}
        <section className="mt-10 rounded-xl border border-[#29382F] bg-[#17221D] p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1D3026] text-[#79B99A]">
              <Sparkles className="h-5 w-5" />
            </div>

            <div>
              <h3 className="font-semibold text-[#E8EEE9]">
                Create more with AI
              </h3>
              <p className="mt-1 text-sm text-[#899B8E]">
                Give your ideas a starting point. ContentAI will help you turn
                them into meaningful content.
              </p>
            </div>
          </div>
        </section>

        {/* My Contents Section */}
        <section className="mt-12">
          {/* Heading */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[#79B99A]">
                <FileText className="h-5 w-5" />
                <span className="text-sm font-semibold">Your Library</span>
              </div>

              <h2 className="text-xl font-bold text-[#E8EEE9] sm:text-2xl">
                My Contents
              </h2>

              <p className="mt-2 text-sm text-[#899B8E]">
                View and manage your previously generated content.
              </p>
            </div>

            <div className="text-sm text-[#899B8E]">
              {pagination.totalContents} total contents
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#718477]" />

              <Input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPagination((prev) => ({
                    ...prev,
                    currentPage: 1,
                  }));
                }}
                placeholder="Search your contents..."
                className="h-11 border-[#34473A] bg-[#17221D] pl-10 text-[#E8EEE9] placeholder:text-[#718477]"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setPagination((prev) => ({
                  ...prev,
                  currentPage: 1,
                }));
              }}
              className="h-11 rounded-md border border-[#34473A] bg-[#17221D] px-3 text-sm text-[#E8EEE9] outline-none"
            >
              <option value="">All Types</option>
              <option value="BLOG">Blog</option>
              <option value="YOUTUBE_DESCRIPTION">YouTube Description</option>
              <option value="SOCIAL_CAPTION">Social Caption</option>
            </select>

            <select
              value={sortOrder}
              onChange={(e) => {
                setSortOrder(e.target.value);
                setPagination((prev) => ({
                  ...prev,
                  currentPage: 1,
                }));
              }}
              className="h-11 rounded-md border border-[#34473A] bg-[#17221D] px-3 text-sm text-[#E8EEE9] outline-none"
            >
              <option value="desc">Newest First</option>
              <option value="asc">Oldest First</option>
            </select>
          </div>

          {/* Content Cards */}
          {loadingContents ? (
            <div className="flex min-h-40 items-center justify-center rounded-xl border border-[#29382F] bg-[#17221D]">
              <RefreshCw className="h-6 w-6 animate-spin text-[#79B99A]" />
            </div>
          ) : contentError ? (
            <div className="rounded-xl border border-[#29382F] bg-[#17221D] p-6 text-center">
              <p className="text-sm text-red-400">{contentError}</p>

              <button
                onClick={fetchMyContents}
                className="mt-3 text-sm font-medium text-[#79B99A] hover:underline"
              >
                Try again
              </button>
            </div>
          ) : contents.length === 0 ? (
            <div className="rounded-xl border border-[#29382F] bg-[#17221D] px-6 py-12 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1D3026]">
                <Sparkles className="h-6 w-6 text-[#79B99A]" />
              </div>

              <h3 className="font-semibold text-[#E8EEE9]">
                No contents found
              </h3>

              <p className="mt-2 text-sm text-[#899B8E]">
                Your generated contents will appear here.
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {contents.map((content) => (
                  <Card
                    key={content.id}
                    className="border-[#29382F] bg-[#17221D] shadow-none transition-colors hover:border-[#65A987]/50"
                  >
                    <CardContent className="flex h-full flex-col p-5">
                      <div className="mb-4 flex items-center justify-between">
                        <span className="rounded-md border border-[#34473A] bg-[#111B15] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#79B99A]">
                          {content.type.replaceAll("_", " ")}
                        </span>

                        <Clock className="h-4 w-4 text-[#718477]" />
                      </div>

                      <h3 className="line-clamp-2 text-base font-semibold text-[#E8EEE9]">
                        {content.title}
                      </h3>

                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#899B8E]">
                        {content.content}
                      </p>

                      <div className="mt-auto border-t border-[#29382F] pt-4">
                        <div className="mb-3 flex items-center justify-between">
                          <p className="text-xs text-[#718477]">
                            {new Date(content.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              },
                            )}
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedContent(content)}
                            className="flex h-9 flex-1 items-center justify-center gap-2 rounded-md border border-[#34473A] text-sm font-medium text-[#79B99A] transition-colors hover:bg-[#1D3026]"
                          >
                            <Eye className="h-4 w-4" />
                            Preview
                          </button>

                          <button
                            onClick={() => {
                              setContentToDelete(content.id);
                              setDeleteDialogOpen(true);
                            }}
                            disabled={deletingId === content.id}
                            className="flex h-9 items-center justify-center gap-2 rounded-md border border-red-500/20 px-3 text-sm text-red-400 transition-colors hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {deletingId === content.id ? (
                              <RefreshCw className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
                            )}
                            Delete
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-[#899B8E]">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    disabled={!pagination.hasPrevPage}
                    onClick={() =>
                      setPagination((prev) => ({
                        ...prev,
                        currentPage: prev.currentPage - 1,
                      }))
                    }
                    className="flex h-9 items-center gap-1 rounded-md border border-[#34473A] px-3 text-sm text-[#E8EEE9] transition-colors hover:bg-[#1D3026] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>

                  <button
                    disabled={!pagination.hasNextPage}
                    onClick={() =>
                      setPagination((prev) => ({
                        ...prev,
                        currentPage: prev.currentPage + 1,
                      }))
                    }
                    className="flex h-9 items-center gap-1 rounded-md border border-[#34473A] px-3 text-sm text-[#E8EEE9] transition-colors hover:bg-[#1D3026] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </section>

        {/* Content Preview Modal */}
        {selectedContent && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedContent(null)}
          >
            <div
              className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#34473A] bg-[#17221D] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#29382F] p-5 sm:p-6">
                <div className="min-w-0">
                  <span className="rounded-md border border-[#34473A] bg-[#111B15] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#79B99A]">
                    {selectedContent.type.replaceAll("_", " ")}
                  </span>

                  <h2 className="mt-3 text-xl font-bold text-[#E8EEE9]">
                    {selectedContent.title}
                  </h2>

                  <p className="mt-2 text-xs text-[#718477]">
                    Created on{" "}
                    {new Date(selectedContent.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedContent(null)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#899B8E] hover:bg-[#1D3026] hover:text-white"
                  aria-label="Close preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="overflow-y-auto p-5 sm:p-6">
                <h3 className="mb-3 text-sm font-semibold text-[#79B99A]">
                  Generated Content
                </h3>

                <div className="whitespace-pre-wrap break-words text-sm leading-7 text-[#D0DAD2]">
                  {selectedContent.content}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-between border-t border-[#29382F] p-4">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 rounded-md border border-[#34473A] px-5 py-2 text-sm font-medium text-[#79B99A] transition-colors hover:bg-[#1D3026]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Content
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setSelectedContent(null);
                    setCopied(false);
                  }}
                  className="rounded-md bg-[#65A987] px-5 py-2 text-sm font-semibold text-[#101916] hover:bg-[#79B99A]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <AlertDialog
        open={deleteDialogOpen}
        onOpenChange={(open) => {
          if (!deletingId) {
            setDeleteDialogOpen(open);

            if (!open) {
              setContentToDelete(null);
            }
          }
        }}
      >
        <AlertDialogContent className="border-[#34473A] bg-[#17221D]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-[#E8EEE9]">
              Delete Content?
            </AlertDialogTitle>

            <AlertDialogDescription className="text-[#899B8E]">
              Are you sure you want to delete this content? This action cannot
              be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel
              disabled={!!deletingId}
              className="border-[#34473A] bg-[#111B15] text-[#E8EEE9] hover:bg-[#1D3026] hover:text-white"
            >
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              disabled={!!deletingId}
              className="bg-red-500 text-white hover:bg-red-600"
            >
              {deletingId ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Yes, Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Dashboard;
