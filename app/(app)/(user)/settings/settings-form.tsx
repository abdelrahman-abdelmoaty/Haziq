"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Github, Mail, AlertCircle, Unlink, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import {
  updateSettings,
  linkAccount,
  unlinkAccount,
  addCredentials,
  removeAllConversations,
} from "./actions";
import { UserWithAccounts } from "@/lib/types";
import { useRouter } from "next/navigation";

const settingsFormSchema = z
  .object({
    name: z
      .string()
      .min(2, {
        message: "Name must be at least 2 characters.",
      })
      .max(50, {
        message: "Name must not be longer than 50 characters.",
      }),
    email: z.string().email({
      message: "Please enter a valid email address.",
    }),
    currentPassword: z.string().optional(),
    newPassword: z
      .string()
      .min(8, {
        message: "Password must be at least 8 characters.",
      })
      .optional()
      .or(z.literal("")),
    confirmNewPassword: z.string().optional(),
  })
  .refine(
    data => {
      if (
        data.newPassword &&
        data.newPassword.length > 0 &&
        !data.currentPassword
      ) {
        return false;
      }
      return true;
    },
    {
      message: "Current password is required to set a new password",
      path: ["currentPassword"],
    }
  )
  .refine(
    data => {
      if (
        data.newPassword &&
        data.newPassword.length > 0 &&
        data.newPassword !== data.confirmNewPassword
      ) {
        return false;
      }
      return true;
    },
    {
      message: "Passwords do not match",
      path: ["confirmNewPassword"],
    }
  );

const credentialsSchema = z
  .object({
    password: z.string().min(8, {
      message: "Password must be at least 8 characters.",
    }),
    confirmPassword: z.string(),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SettingsFormValues = z.infer<typeof settingsFormSchema>;
type CredentialsFormValues = z.infer<typeof credentialsSchema>;

export function SettingsForm({ user }: { user: UserWithAccounts }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isLinkingLoading, setIsLinkingLoading] = useState<string | null>(null);
  const [showAddCredentials, setShowAddCredentials] = useState(false);
  const [isDeletingConversations, setIsDeletingConversations] = useState(false);

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: {
      name: user.name || "",
      email: user.email || "",
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const credentialsForm = useForm<CredentialsFormValues>({
    resolver: zodResolver(credentialsSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const hasPassword = !!user.password;
  const googleAccount = user.accounts?.find(
    account => account.provider === "google"
  );
  const githubAccount = user.accounts?.find(
    account => account.provider === "github"
  );

  async function onSubmit(data: SettingsFormValues) {
    // Check if any values have changed
    const hasChanges =
      data.name !== user.name ||
      data.email !== user.email ||
      data.newPassword !== "";

    if (!hasChanges) {
      toast.error("No changes to save");
      return;
    }

    setIsLoading(true);

    const { error, success } = await updateSettings({
      name: data.name,
      email: data.email,
      password: data.newPassword,
      confirmPassword: data.confirmNewPassword,
      currentPassword: data.currentPassword,
    });

    if (error) {
      toast.error(error);
    } else if (success) {
      toast.success(success);
      form.reset();
    }
    setIsLoading(false);
  }

  async function onAddCredentials(data: CredentialsFormValues) {
    setIsLoading(true);

    const { error, success } = await addCredentials({
      password: data.password,
      confirmPassword: data.confirmPassword,
    });

    if (error) {
      toast.error(error);
    } else if (success) {
      toast.success(success);
      setShowAddCredentials(false);
    }
    setIsLoading(false);
  }

  async function handleLinkAccount(provider: "google" | "github") {
    setIsLinkingLoading(provider);
    try {
      await linkAccount(provider);
    } catch {
      toast.error(`Failed to link ${provider} account. Please try again.`);
      setIsLinkingLoading(null);
    }
  }

  async function handleUnlinkAccount(provider: "google" | "github") {
    // Check if this is the only authentication method
    const hasOtherMethods =
      (provider === "google" && (githubAccount || hasPassword)) ||
      (provider === "github" && (googleAccount || hasPassword));

    if (!hasOtherMethods) {
      toast.error(
        "Cannot unlink your only authentication method. Please add another method first."
      );
      return;
    }

    setIsLinkingLoading(provider);
    try {
      const { error, success } = await unlinkAccount(provider);
      if (error) {
        toast.error(error);
      } else if (success) {
        toast.success(success);
        router.refresh();
      }
    } catch {
      toast.error(`Failed to unlink ${provider} account. Please try again.`);
    }
    setIsLinkingLoading(null);
  }

  async function handleRemoveAllConversations() {
    setIsDeletingConversations(true);
    
    try {
      const { error, success } = await removeAllConversations();
      if (error) {
        toast.error(error);
      } else if (success) {
        toast.success(success);
        router.refresh();
      }
    } catch {
      toast.error("Failed to delete conversations. Please try again.");
    }
    
    setIsDeletingConversations(false);
  }

  return (
    <div className="space-y-6">
      {/* Profile Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>
            Update your personal information and contact details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your name"
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormDescription>Your full name.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your email"
                        type="email"
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormDescription>
                      Your email address will not be shared publicly.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {hasPassword && (
                <>
                  <FormField
                    control={form.control}
                    name="currentPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current Password</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter current password"
                            type="password"
                            {...field}
                            disabled={isLoading}
                          />
                        </FormControl>
                        <FormDescription>
                          Enter your current password to make changes.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="newPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>New Password</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter new password"
                            type="password"
                            {...field}
                            disabled={isLoading}
                          />
                        </FormControl>
                        <FormDescription>
                          Leave blank if you don&apos;t want to change your
                          password.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="confirmNewPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirm New Password</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Confirm new password"
                            type="password"
                            {...field}
                            disabled={isLoading}
                          />
                        </FormControl>
                        <FormDescription>
                          Re-enter your new password.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}

              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Updating..." : "Update profile"}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* Connected Accounts */}
      <Card>
        <CardHeader>
          <CardTitle>Connected Accounts</CardTitle>
          <CardDescription>
            Manage your authentication methods and linked accounts.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Email & Password */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Email & Password</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {hasPassword ? (
                <Badge variant="secondary">Connected</Badge>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAddCredentials(true)}
                  disabled={isLoading}
                >
                  Add Password
                </Button>
              )}
            </div>
          </div>

          {/* Google Account */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center space-x-3">
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <div>
                <p className="font-medium">Google</p>
                <p className="text-sm text-muted-foreground">
                  {googleAccount ? "Connected" : "Not connected"}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {googleAccount ? (
                <>
                  <Badge variant="secondary">Connected</Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleUnlinkAccount("google")}
                    disabled={isLinkingLoading === "google"}
                  >
                    <Unlink className="h-4 w-4 mr-1" />
                    {isLinkingLoading === "google" ? "Unlinking..." : "Unlink"}
                  </Button>
                </>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleLinkAccount("google")}
                  disabled={isLinkingLoading === "google"}
                >
                  {isLinkingLoading === "google" ? "Connecting..." : "Connect"}
                </Button>
              )}
            </div>
          </div>

          {/* GitHub Account */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center space-x-3">
              <Github className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium">GitHub</p>
                <p className="text-sm text-muted-foreground">
                  {githubAccount ? "Connected" : "Not connected"}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {githubAccount ? (
                <>
                  <Badge variant="secondary">Connected</Badge>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleUnlinkAccount("github")}
                    disabled={isLinkingLoading === "github"}
                  >
                    <Unlink className="h-4 w-4 mr-1" />
                    {isLinkingLoading === "github" ? "Unlinking..." : "Unlink"}
                  </Button>
                </>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleLinkAccount("github")}
                  disabled={isLinkingLoading === "github"}
                >
                  {isLinkingLoading === "github" ? "Connecting..." : "Connect"}
                </Button>
              )}
            </div>
          </div>

          {!hasPassword && (googleAccount || githubAccount) && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Add an email and password to your account for additional
                security and easier access.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Data Management */}
      <Card>
        <CardHeader>
          <CardTitle>Data Management</CardTitle>
          <CardDescription>
            Manage your conversation history and data.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 border rounded-lg border-destructive/20">
            <div className="flex items-center space-x-3">
              <Trash2 className="h-5 w-5 text-destructive" />
              <div>
                <p className="font-medium text-destructive">Delete All Conversations</p>
                <p className="text-sm text-muted-foreground">
                  Permanently remove all your conversation history
                </p>
              </div>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="destructive"
                  size="sm"
                  disabled={isDeletingConversations}
                >
                  {isDeletingConversations ? "Deleting..." : "Delete All"}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete all your conversations and remove all your conversation history from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleRemoveAllConversations}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    disabled={isDeletingConversations}
                  >
                    {isDeletingConversations ? "Deleting..." : "Delete All Conversations"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>

      {/* Add Credentials Modal */}
      {showAddCredentials && (
        <Card>
          <CardHeader>
            <CardTitle>Add Email & Password Authentication</CardTitle>
            <CardDescription>
              Set up a password for your account to enable email and password
              authentication.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...credentialsForm}>
              <form
                onSubmit={credentialsForm.handleSubmit(onAddCredentials)}
                className="space-y-4"
              >
                <FormField
                  control={credentialsForm.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Enter password"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormDescription>
                        Must be at least 8 characters long.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={credentialsForm.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="Confirm password"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex space-x-2">
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? "Adding..." : "Add Password"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAddCredentials(false)}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
