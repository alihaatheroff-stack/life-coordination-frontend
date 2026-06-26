import { useRandomChat } from "@/hooks/useRandomChat";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { WaitingNotification } from "@/components/random-chat/WaitingNotification";
import { CameraPermissionDialog } from "@/components/random-chat/CameraPermissionDialog";
import { RandomChatLobby } from "@/components/random-chat/RandomChatLobby";
import { RandomChatSession } from "@/components/random-chat/RandomChatSession";
import { RandomChatReportDialog } from "@/components/random-chat/RandomChatReportDialog";

export default function RandomChat() {
  const {
    chatMode,
    isSearching,
    currentSession,
    currentUserId,
    isVideoEnabled,
    isAudioEnabled,
    showReportDialog,
    setShowReportDialog,
    reportReason,
    setReportReason,
    reportDescription,
    setReportDescription,
    messages,
    messageInput,
    setMessageInput,
    peerConnectionState,
    showInvitePanel,
    setShowInvitePanel,
    inviteSearch,
    setInviteSearch,
    showCameraPermission,
    setShowCameraPermission,
    showNoUsersNotification,
    setShowNoUsersNotification,
    localVideoRef,
    remoteVideoRef,
    navigate,
    toast,
    handleCameraPermission,
    findMatch,
    nextUser,
    toggleVideo,
    toggleAudio,
    handleReport,
    handleBlock,
    sendMessage,
    getConnectionStatusBadge,
  } = useRandomChat();

  const connectionStatus = getConnectionStatusBadge();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate("/random-chat")} className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Connect
        </Button>

        <div className="max-w-7xl mx-auto">
          {!currentSession ? (
            <RandomChatLobby
              chatMode={chatMode}
              isSearching={isSearching}
              findMatch={findMatch}
              localVideoRef={localVideoRef}
              showInvitePanel={showInvitePanel}
              setShowInvitePanel={setShowInvitePanel}
              inviteSearch={inviteSearch}
              setInviteSearch={setInviteSearch}
              toast={toast}
              navigate={navigate}
            />
          ) : (
            <RandomChatSession
              chatMode={chatMode}
              messages={messages}
              currentUserId={currentUserId}
              messageInput={messageInput}
              setMessageInput={setMessageInput}
              sendMessage={sendMessage}
              localVideoRef={localVideoRef}
              remoteVideoRef={remoteVideoRef}
              peerConnectionState={peerConnectionState}
              connectionStatus={connectionStatus}
              isVideoEnabled={isVideoEnabled}
              isAudioEnabled={isAudioEnabled}
              toggleVideo={toggleVideo}
              toggleAudio={toggleAudio}
              nextUser={nextUser}
              setShowReportDialog={setShowReportDialog}
              handleBlock={handleBlock}
            />
          )}
        </div>
      </div>

      <RandomChatReportDialog
        open={showReportDialog}
        onOpenChange={setShowReportDialog}
        reportReason={reportReason}
        setReportReason={setReportReason}
        reportDescription={reportDescription}
        setReportDescription={setReportDescription}
        onSubmit={handleReport}
      />

      <CameraPermissionDialog
        open={showCameraPermission}
        onClose={() => setShowCameraPermission(false)}
        onAllow={handleCameraPermission}
      />

      {showNoUsersNotification && !currentSession && (
        <WaitingNotification
          interval={5000}
          onClose={() => setShowNoUsersNotification(false)}
        />
      )}
    </div>
  );
}
